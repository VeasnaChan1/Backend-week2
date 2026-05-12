1. What happens when you visit a URL that doesn’t match any of the three defined? 
--> answer: it shows "404 Not Found"
2. Why do we check both the req.url and req.method? 
--> answer: We check both req.url AND req.method because the same URL can serve different purposes depending on the HTTP method. For example, GET /contact-us is used to read the data, while POST /contact-us is used to save data to the server. Without checking the method, the server wouldn't know which action to perform.
3. What MIME type (Content-Type) do you set when returning HTML instead of plaitext? 
--> answer: The MIME type for HTML is "text/html".
4. How might this routing logic become harder to manage as routes grow? 
--> answer: As the number of routes increases, the if-else chain becomes longer and more complex, making it harder to maintain and debug.   
5. What benefits might a framework offer to simplify this logic? 
--> answer: A framework can provide a more structured way to define routes, often using a routing table or decorators, which can make the code cleaner and easier to manage. It can also offer features like middleware, error handling, and support for different HTTP methods without needing to write complex if-else statements.