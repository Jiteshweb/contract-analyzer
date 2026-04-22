from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Contract
from .serializers import ContractSerializer
from rest_framework import generics
from .serializers import RegisterSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework.generics import ListAPIView
from .pdf_utils import extract_text_from_pdf
from .gemini_service import analyze_contract
from rest_framework.generics import RetrieveAPIView


class ContractUploadView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = ContractSerializer(data=request.data)

        if serializer.is_valid():
            contract = serializer.save(status="processing")

            file_path = contract.file.path

            # Extract text
            text = extract_text_from_pdf(file_path)

            contract.file_text = text

            # AI Analysis
            result = analyze_contract(text)

            contract.status = "analyzed"
            contract.risk_score = result.get("risk_score")

            contract.risk_factor = result.get("risk_factors")

            contract.keywords = result.get("keywords", [])
            contract.observation = result.get("observations")
            contract.recommendation = result.get("recommendations")
            contract.over_all_summary = result.get("overall_summary")

            contract.save()

            return Response({"message": "Contract analyzed", "data": result})


class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer


class ContractListView(ListAPIView):
    serializer_class = ContractSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Contract.objects.filter().order_by("-created_at")


class ContractDetails(RetrieveAPIView):
    queryset = Contract.objects.all()
    serializer_class = ContractSerializer
    permission_classes = [IsAuthenticated]
    lookup_field = "id"
    lookup_url_kwarg = "id"

