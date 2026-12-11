from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password
from django.contrib.auth import authenticate
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from .models import User
import uuid


class RegisterSerializer(serializers.ModelSerializer):

    full_name = serializers.CharField(write_only=True, max_length=150)
    password = serializers.CharField(
        write_only=True,
        validators=[validate_password]
    )
    confirm_password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = [
            'full_name',
            'email',
            'password',
            'confirm_password'
        ]

    def validate_email(self, value):
        value = value.lower().strip()

        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "Email already registered."
            )

        return value

    def validate(self, data):

        if data['password'] != data['confirm_password']:
            raise serializers.ValidationError({
                "confirm_password": "Passwords do not match."
            })

        return data

    def create(self, validated_data):

        validated_data.pop('confirm_password')
        full_name = validated_data.pop('full_name')
        names = full_name.split(maxsplit=1)

        user = User.objects.create_user(
            username=uuid.uuid4().hex,
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=names[0],
            last_name=names[1] if len(names) > 1 else ''
        )

        return user


class LoginSerializer(TokenObtainPairSerializer):

    username_field = 'email'

    def validate(self, attrs):

        email = attrs['email'].lower().strip()
        password = attrs['password']

        user = User.objects.filter(email=email).first()

        if user is None:
            raise serializers.ValidationError(
                "Invalid email or password."
            )

        user = authenticate(
            username=user.username,
            password=password
        )

        if user is None:
            raise serializers.ValidationError(
                "Invalid email or password."
            )

        refresh = self.get_token(user)

        return {
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            'user': {
                'id': user.id,
                'email': user.email,
                'full_name': user.get_full_name(),
                'is_staff': user.is_staff
            }
        }    