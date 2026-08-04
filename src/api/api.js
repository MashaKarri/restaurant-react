import axios from "axios";

export async function fetchRecepie() {
  const response = await axios.get("/restaurant-react/recepies.json");
  return response.data;
}

export async function fetchRecepieById(id) {
  const response = await axios.get("/restaurant-react/recepies.json");

  return response.data.find((recepie) => recepie.id === Number(id));
}
