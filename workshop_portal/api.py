from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from django.contrib.auth import authenticate, login, logout
from workshop_app.models import Workshop, WorkshopType
from workshop_app.models import states as STATE_CHOICES
import datetime as dt
from django.utils import timezone


@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    username = request.data.get('username')
    password = request.data.get('password')
    user = authenticate(request, username=username, password=password)
    if user:
        login(request, user)
        return Response({'success': True, 'username': user.username})
    return Response({'success': False, 'error': 'Invalid credentials'}, status=400)


@api_view(['POST'])
def logout_view(request):
    logout(request)
    return Response({'success': True})


@api_view(['GET'])
@permission_classes([AllowAny])
def workshops_list(request):
    from_date = request.GET.get('from_date')
    to_date = request.GET.get('to_date')
    state = request.GET.get('state')
    workshop_type = request.GET.get('workshop_type')
    sort = request.GET.get('sort', 'date')

    if from_date and to_date:
        workshops = Workshop.objects.filter(
            date__range=(from_date, to_date), status=1
        ).order_by(sort)
    else:
        today = timezone.now()
        upto = today + dt.timedelta(days=15)
        workshops = Workshop.objects.filter(
            date__range=(today, upto), status=1
        ).order_by('date')

    if state:
        workshops = workshops.filter(coordinator__profile__state=state)
    if workshop_type:
        workshops = workshops.filter(workshop_type_id=workshop_type)

    data = []
    for i, w in enumerate(workshops, 1):
        data.append({
            'id': i,
            'coordinator': w.coordinator.get_full_name() if w.coordinator else '',
            'institute': w.coordinator.profile.institute if hasattr(w.coordinator, 'profile') else '',
            'instructor': w.instructor.get_full_name() if w.instructor else '',
            'workshop': w.workshop_type.name if w.workshop_type else '',
            'date': w.date.strftime('%d %b %Y') if w.date else '',
        })

    return Response({'workshops': data, 'total': len(data)})


@api_view(['GET'])
@permission_classes([AllowAny])
def workshop_types(request):
    types = WorkshopType.objects.all().values('id', 'name')
    return Response(list(types))


@api_view(['GET'])
@permission_classes([AllowAny])
def states_list(request):
    return Response([{'code': code, 'name': name} for code, name in STATE_CHOICES])