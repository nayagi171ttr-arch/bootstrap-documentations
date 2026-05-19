from django.shortcuts import render, redirect
from .models import Booking

def welcome(request):
    return render(request,'welcome.html')

def register(request):
    return render(request,'register.html')

def forms(request):
    return render(request,'forms.html')

def thankyou(request):
    return render(request,'tq.html')

def book(request):
    if request.method == "POST":

        name = request.POST.get('name')
        phone = request.POST.get('phone')
        email = request.POST.get('email')
        age = request.POST.get('age')

        Booking.objects.create(
            name=name,
            phone=phone,
            email=email,
            age=age
        )

        return redirect('/thankyou/')
