import axios from "axios";

async function getUser() {
    try {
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
