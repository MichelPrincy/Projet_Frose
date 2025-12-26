import Box from "@mui/material/Box";
import styled from "@mui/material/styles/styled";

import { Span } from "./Typography";
// J'ai retiré l'import de MatxLogo car on ne l'utilise plus
// import { MatxLogo } from "app/components";
import useSettings from "app/hooks/useSettings";

// 1. IMPORT DE L'IMAGE LOCALE
// Le "./" signifie "dans le même dossier"
import logoEni from "./images.png";

// STYLED COMPONENTS
const BrandRoot = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "20px 18px 20px 29px"
}));

const StyledSpan = styled(Span)(({ mode }) => ({
  fontSize: 18,
  marginLeft: ".5rem",
  display: mode === "compact" ? "none" : "block"
}));

export default function Brand({ children }) {
  const { settings } = useSettings();
  const leftSidebar = settings.layout1Settings.leftSidebar;
  const { mode } = leftSidebar;

  return (
    <BrandRoot>
      <Box display="flex" alignItems="center">
        {/* 2. REMPLACEMENT DU LOGO PAR L'IMAGE */}
        <img
          src={logoEni}
          alt="Logo ENI"
          style={{ width: "40px", height: "auto" }} // Ajustez la taille ici (40px est standard pour un logo)
        />

        <StyledSpan mode={mode} className="sidenavHoverShow">
          ENI HC
        </StyledSpan>
      </Box>

      <Box className="sidenavHoverShow" sx={{ display: mode === "compact" ? "none" : "block" }}>
        {children || null}
      </Box>
    </BrandRoot>
  );
}
