from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Book, Cart
from .serializers import BookSerializer, CartSerializer


@api_view(['GET', 'POST'])
def books(request):

    if request.method == 'GET':
        books = Book.objects.all()
        serializer = BookSerializer(books, many=True)
        return Response(serializer.data)

    if request.method == 'POST':
        serializer = BookSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)

        return Response(serializer.errors, status=400)


@api_view(['GET', 'PUT', 'DELETE'])
def book_detail(request, id):

    try:
        book = Book.objects.get(id=id)
    except Book.DoesNotExist:
        return Response({"error": "Book not found"}, status=404)

    # GET single book
    if request.method == 'GET':
        serializer = BookSerializer(book)
        return Response(serializer.data)

    # UPDATE book
    if request.method == 'PUT':
        serializer = BookSerializer(book, data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors, status=400)

    # DELETE book
    if request.method == 'DELETE':
        book.delete()
        return Response({"message": "Book deleted"})


# ---------------- CART ----------------

@api_view(['GET', 'POST'])
def cart(request):

    if request.method == 'GET':
        items = Cart.objects.all()
        serializer = CartSerializer(items, many=True)
        return Response(serializer.data)

    if request.method == 'POST':
        serializer = CartSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)

        return Response(serializer.errors, status=400)


@api_view(['DELETE'])
def delete_cart(request, id):

    try:
        item = Cart.objects.get(id=id)
    except Cart.DoesNotExist:
        return Response({"error": "Item not found"}, status=404)

    item.delete()
    return Response({"message": "Cart item deleted"})
