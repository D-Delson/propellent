import styled from "styled-components";
import { navItems } from "../../data/content";

const Wrapper = styled.footer`
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.muted};
  padding: 40px 24px 56px;
  margin-top: ${({ theme }) => theme.layout.sectionSpacing};
`;

const Inner = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 24px;
`;

const Brand = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.1rem;
  font-weight: 700;
`;

const Links = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;

  a {
    color: ${({ theme }) => theme.colors.subtext};
    font-size: 0.95rem;
  }
`;

const Legal = styled.p`
  width: 100%;
  color: ${({ theme }) => theme.colors.subtext};
  font-size: 0.85rem;
  margin: 24px 0 0;
`;

export const Footer = () => (
  <Wrapper>
    <Inner>
      <Brand>Propellent</Brand>
      <Links>
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </Links>
      <Legal>
        © {new Date().getFullYear()} Propellent. Made in Framer-inspired clone.
      </Legal>
    </Inner>
  </Wrapper>
);
