from django.shortcuts import (
    render,
    HttpResponse,
)  # Import necessary functions for rendering templates and HTTP responses

# Create your views here.


# View function for the home page
def home(request):
    """
    Handles the request for the 'home' page.
    - Prints a message to the console ("Hello, World!").
    - Prepares a dictionary of user data and passes it to the template.
    - Renders the 'test1/index.html' template with the user data.
    """
    print(
        "Hello, World!"
    )  # Log a message to the console when the home page is accessed

    # Example data to pass to the template
    userData = {
        "name": "John",  # User's name
        "age": 10,  # User's age
        "city": "New York",  # User's city
        "stats": [  # List of subjects and marks
            {"id": 1, "subject": "Math", "marks": 90},
            {"id": 2, "subject": "Science", "marks": 85},
            {"id": 3, "subject": "English", "marks": 80},
            {"id": 4, "subject": "History", "marks": 88},
            {"id": 5, "subject": "Geography", "marks": 82},
        ],
    }

    # Render the 'index.html' template and pass the `userData` dictionary to it
    return render(request, "test1/index.html", userData)


# View function for the about page
def about(request):
    """
    Handles the request for the 'about' page.
    - Renders the 'test1/about.html' template.
    """
    return render(request, "test1/about.html")  # Render the 'about.html' template
