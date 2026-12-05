from django.contrib import admin
from .models import Category, Product, Tag

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ["name", "created_at", "modified_at"]
    search_field = ["name"]

@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    list_display = ["name", "created_at", "modified_at"]
    search_field = ["name"]

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ["name", "category", "created_at", "modified_at"]
    list_filter = ["category", "tags"]
    search_fields = ["name", "description"]


