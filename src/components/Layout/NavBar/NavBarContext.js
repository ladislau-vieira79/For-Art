import { createContext } from "react";

// true quando a NavBar global já está a ser mostrada pelo LayoutMobile.
// Assim, uma página que ainda importe <NavBar /> por conta própria não
// cria uma segunda barra (a dela devolve null).
export const NavBarContext = createContext(false);