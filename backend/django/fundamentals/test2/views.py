from django.shortcuts import render  # Import the render function to render templates

# Create your views here.


def home(request):
    """
    Handles the request for the home page.
    - Prints the value of the "page" query parameter from the GET request (if provided).
    - Renders the 'test2/index.html' template.
    """
    # Retrieve the "page" query parameter from the request's GET data
    # Example: If the URL is "/?page=2", this will print "2".
    print(request.GET.get("page"))

    # Render the 'index.html' template located in the 'test2' directory
    return render(request, "test2/index.html")
