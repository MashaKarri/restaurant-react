import { Wrapper, Title, StyledLink } from "./NotFound.styled.js";

export default function NotFound() {
  return (
    <Wrapper>
      <Title>404</Title>

      <h2>Page Not Found</h2>

      <StyledLink to="/">Go Home</StyledLink>
    </Wrapper>
  );
}
