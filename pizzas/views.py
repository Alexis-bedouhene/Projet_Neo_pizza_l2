from rest_framework.generics import ListAPIView, RetrieveAPIView
from .models import Pizza
from .serializers import PizzaSerializer


class PizzaListApi(ListAPIView):
    serializer_class = PizzaSerializer

    def get_queryset(self):
        pizzas = Pizza.objects.all()
        search = self.request.GET.get("search", "").strip().lower()

        if search:
            ids = []
            for p in pizzas:
                texte = p.name + " " + " ".join(p.ingredients)
                if search in texte.lower():
                    ids.append(p.pk)
            return pizzas.filter(pk__in=ids)

        return pizzas


class PizzaDetailApi(RetrieveAPIView):
    queryset = Pizza.objects.all()
    serializer_class = PizzaSerializer