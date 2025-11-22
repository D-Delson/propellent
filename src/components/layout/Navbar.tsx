import styled from "styled-components";
import { navItems } from "../../data/content";
import { Button } from "../common/Button";

const Bar = styled.nav`
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(249, 250, 251, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.muted};
`;

const Inner = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: 18px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
`;

const Brand = styled.a`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.3rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

const NavLinks = styled.ul`
  list-style: none;
  display: flex;
  gap: 26px;
  margin: 0;
  padding: 0;
  flex: 1;
  justify-content: center;
  font-weight: 500;

  a {
    color: ${({ theme }) => theme.colors.subtext};
    transition: color ${({ theme }) => theme.transitions.default};

    &:hover {
      color: ${({ theme }) => theme.colors.text};
    }
  }

  @media (max-width: 900px) {
    display: none;
  }
`;

export const Navbar = () => (
  <Bar>
    <Inner>
      <Brand href="/">Propellent</Brand>
      <NavLinks>
        {navItems.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </NavLinks>
      <Button href="#get-template">Get Template</Button>
    </Inner>
  </Bar>
);
