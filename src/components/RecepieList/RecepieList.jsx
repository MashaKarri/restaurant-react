import { RecepieCart } from "../RecepieCart/RecepieCart";
import { List } from "./RecepieList.styled.js";

export default function RecepieList({ recepies }) {
  return (
    <List>
      {recepies.map((recepie) => (
        <RecepieCart key={recepie.id} recepie={recepie} />
      ))}
    </List>
  );
}
