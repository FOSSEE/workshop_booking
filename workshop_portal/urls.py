from django.urls import path, include
from django.conf.urls.static import static
from django.contrib import admin
from django.conf import settings
from django.views.generic import TemplateView
from workshop_portal import api

urlpatterns = [
    path('admin/', admin.site.urls),
    path('workshop/', include('workshop_app.urls')),
    path('reset/', include('django.contrib.auth.urls')),
    path('page/', include('cms.urls')),
    path('statistics/', include('statistics_app.urls')),

    # API endpoints
    path('api/login/', api.login_view),
    path('api/logout/', api.logout_view),
    path('api/workshops/', api.workshops_list),
    path('api/workshop-types/', api.workshop_types),
    path('api/states/', api.states_list),

    # React routes — serve index.html for these
    path('stats/', TemplateView.as_view(template_name='index.html')),
    path('', TemplateView.as_view(template_name='index.html')),
]

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)