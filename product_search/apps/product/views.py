from django.shortcuts import render
from django.http import JsonResponse
from django.db.models import Q
from apps.product.models import Category, Product, Tag


def product_list(request):

    #Get Category ID from incoming filter and turn string into int
    try:
        category_id = int(request.GET.get("category", 0))
    except:
        return JsonResponse({"error": f"Invalid Category ID"}, status=400)


    #Get List of Tag IDs from incoming filter
    try:
        tag_ids = []
        for tag in request.GET.getlist('tag'):
            tag_ids.append(int(tag))
    except:
        return JsonResponse({"error": f"Invalid Tag ID"}, status=400)


    #Get Search value
    search = request.GET.get("search")

    #Prime the foreign keys to avoid the N+1 query issue
    products = Product.objects.select_related("category").prefetch_related("tags")

    if category_id:
        products = products.filter(category__id=category_id)
    if tag_ids:
        # Instead of pulling a product that has one of the filter tags, will be lookig for product
        # that has all the selected tags
        for tag_id in tag_ids:
            products = products.filter(tags__id=tag_id)

    if search:
        products = products.filter(Q(name__icontains=search) | Q(description__icontains=search))

    data = []
    for p in products:
        data.append({
            "id": p.id,
            "name": p.name,
            "description": p.description,
            "price": p.price,
            "category": {"id": p.category.id, "name": p.category.name},
            "tags": [{"id": t.id, "name": t.name} for t in p.tags.all()]
        })
    return JsonResponse(data, safe=False)

def category_list(request):
    return JsonResponse(list(Category.objects.values("id", "name")), safe=False)


def tag_list(request):
    return JsonResponse(list(Tag.objects.values("id", "name")), safe=False)
