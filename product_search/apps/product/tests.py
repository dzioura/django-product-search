import pytest
from django.core.management import call_command
from apps.product.models import Category, Tag

@pytest.fixture
def data(db):
    call_command("loaddata", "sample_data")


def test_category_list(client, data):
    categories = client.get('/category')
    assert categories.status_code == 200
    assert len(categories.json()) == 5

def test_tag_list(client, data):
    tags = client.get('/tags')
    assert tags.status_code == 200
    assert len(tags.json()) == 10

def test_products_list(client, data):
    products = client.get('/product')
    assert products.status_code == 200
    assert len(products.json()) == 20

def test_product_category_filter(client, data):
    lumber = Category.objects.get(name='Lumber')
    products = client.get('/product', {"category":lumber.id})
    assert products.status_code == 200
    product_json = products.json()
    assert len(product_json) == 4
    for product in product_json:
        assert product['category']['name'] == lumber.name

def test_product_category_filter_empty(client, data):
    products = client.get('/product', {"category":9999999999999})
    assert products.status_code == 200
    product_json = products.json()
    assert len(product_json) == 0

def test_product_category_filter_error(client, data):
    products = client.get('/product', {"category":'a'})
    assert products.status_code == 400

def test_product_tag_filter(client, data):
    aluminium = Tag.objects.get(name='Aluminium')
    products = client.get('/product', {"tag":aluminium.id})
    assert products.status_code == 200
    product_json = products.json()
    assert len(product_json) == 1
    assert product_json[0]['tags'][0]['name'] == aluminium.name

def test_product_tag_filter_empty(client, data):
    products = client.get('/product', {"tag":9999999999999})
    assert products.status_code == 200
    product_json = products.json()
    assert len(product_json) == 0

def test_product_tag_filter_error(client, data):
    products = client.get('/product', {"tag":'a'})
    assert products.status_code == 400

def test_product_tag_category_filter(client, data):
    aluminium = Tag.objects.get(name='Aluminium')
    wire = Category.objects.get(name='Wire')
    products = client.get('/product', {"category":wire.id, "tag":aluminium.id})
    assert products.status_code == 200
    product_json = products.json()
    assert len(product_json) == 1
    assert product_json[0]['category']['name'] == wire.name
    assert product_json[0]['tags'][0]['name'] == aluminium.name

def test_product_search(client, data):
    products = client.get('/product', {'search': 'Deck'})
    assert products.status_code == 200
    product_json = products.json()
    assert len(product_json) == 2

def test_product_search_and_filter(client, data):
    lumber = Category.objects.get(name='Lumber')
    products = client.get('/product', {'search': 'Deck', 'category':lumber.id})
    assert products.status_code == 200
    product_json = products.json()
    assert len(product_json) == 1
    assert product_json[0]['name'] == '2x6 Deck Board'

