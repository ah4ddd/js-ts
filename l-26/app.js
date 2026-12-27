import axios from "axios";

async function getUser() {
    try {
        // axios.get() makes an HTTP GET request. Axios returns a response
        // object, and response.data contains the actual
        // JSON returned by the API.
        const response = await axios.get(
            "https://jsonplaceholder.typicode.com/users/1"
        );

        console.log("Name:", response.data.name);
        console.log("Email:", response.data.email);

    } catch (error) {
        console.error("Error fetching user:", error.message);
    }
}

getUser();
