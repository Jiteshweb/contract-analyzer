from django.urls import path
from .views import RegisterView, ContractUploadView, ContractListView, ContractDetails

urlpatterns = [
    path("register/", RegisterView.as_view()),
    path("upload/", ContractUploadView.as_view()),
    path("list/", ContractListView.as_view()),
    path("contract-view/", ContractDetails.as_view()),
    path("analysis/<int:id>/", ContractDetails.as_view()),
]
