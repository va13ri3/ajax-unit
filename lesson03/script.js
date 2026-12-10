console.log("JavaScript File is Working");

let xhr = new XMLHttpRequest();
xhr.open("GET", "data.json"); //if we have a missing file, status code would be 404.

xhr.onload = function () {

    console.log(xhr.status) //in console, it logs 200 :)
    console.log(xhr.responseText) //logs json info
}
xhr.onreadystatechange = function () {
    console.log(xhr.readyState); //logs 2,3,4 --> we get this info first
}
xhr.send();

//nothing will log to the console because there isn't anything 

let dogRequest = new XMLHttpRequest();
dogRequest.open("GET", "https://dog.ceo/api/breeds/image/random")

dogRequest.onload = function () {

    console.log(dogRequest.status); //in console, it logs 200 :)
    console.log(dogRequest.responseText); //logs pic of a dog, click the link. it gives a random pic of a dog. when you reload it, you get a different dog.
}

dogRequest.onreadystatechange = function () {
    console.log(dogRequest.readyState); //logs 2,3,4
}

dogRequest.send()

//EXIT TICKET
/*
1. let xhr = new XMLHttpRequest();

2. .send();

3. Error 404 means the file is not found.

4. readyState is a property. 
*/