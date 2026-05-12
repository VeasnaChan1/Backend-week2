Q1 – What error message do you see in the terminal when you access 
http://localhost:3000? What line of code causes it? 
--> Answer: The error message I see in the terminal is : TypeError: res.endd is not a function . The line of code that caused it is return res.endd(); . The correct line would be return res.end()

Q2 – What is the purpose of res.write() and how is it different from res.end()? 
--> Answer: res.write() : Sends chunks of data and res.end():  Finalizes and sends the response.

Q3 – What do you think will happen if res.end() is not called at all? 
--> Answer: When I removed return res.end() the browser keeps loading, because it has not finalized so the server kept waiting for res.end() to stop it.

Q4 – Why do we use http.createServer() instead of just calling a function directly? 
Answer: http.createServer() is like creating an object that wait for incoming request and runs funtions everytime someone visit.

Q5 – How can the server be made more resilient to such errors during development?
Answer: To make the server become more resilient we can use nodemon to restart everytime I make chnages, and we can also use try and catch to handle and identify errors without crashing the programs.