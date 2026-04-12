from django.urls import path, include
from django.conf.urls.static import static
from django.contrib import admin
from django.conf import settings
from django.views.generic import TemplateView


# Lazy wrappers — never import api at module level to avoid circular imports
def login_view(request, *a, **kw):
    from workshop_portal.api import login_view as _v; return _v(request, *a, **kw)

def logout_view(request, *a, **kw):
    from workshop_portal.api import logout_view as _v; return _v(request, *a, **kw)

def workshops_list(request, *a, **kw):
    from workshop_portal.api import workshops_list as _v; return _v(request, *a, **kw)

def workshop_stats(request, *a, **kw):
    from workshop_portal.api import workshop_stats as _v; return _v(request, *a, **kw)

def workshop_types(request, *a, **kw):
    from workshop_portal.api import workshop_types as _v; return _v(request, *a, **kw)

def states_list(request, *a, **kw):
    from workshop_portal.api import states_list as _v; return _v(request, *a, **kw)


urlpatterns = [
    path('admin/', admin.site.urls),
    path('workshop/', include('workshop_app.urls')),
    path('reset/',    include('django.contrib.auth.urls')),
    path('page/',     include('cms.urls')),
    path('statistics/', include('statistics_app.urls')),

    # JSON API
    path('api/login/',          login_view),
    path('api/logout/',         logout_view),
    path('api/workshops/',      workshops_list),
    path('api/stats/',          workshop_stats),
    path('api/workshop-types/', workshop_types),
    path('api/states/',         states_list),

    # React catch-all — MUST be last
    path('stats/', TemplateView.as_view(template_name='index.html')),
    path('',       TemplateView.as_view(template_name='index.html')),
]

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)