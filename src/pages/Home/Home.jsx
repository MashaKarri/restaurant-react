import { useState, useEffect } from "react";
import { fetchRecepie } from "../../api/api";

import RecepieList from "../../components/RecepieList/RecepieList";
import { Wrapper } from "./Home.styled.js";

export default function Home() {
  const [recepies, setRecepies] = useState([]);

  useEffect(() => {
    async function getRecepies() {
      const data = await fetchRecepie();
      setRecepies(data);
    }

    getRecepies();
  }, []);

  return (
    <Wrapper>
      <RecepieList recepies={recepies} />
    </Wrapper>
  );
}
