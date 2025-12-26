import { useState } from "react";
import { Card, CardContent, CardHeader } from "@mui/material";
import { TextField, Button } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { IconButton } from "@mui/material";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from "@mui/material";

// ✅ Import pdfmake compatible Vite
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts.js"; // <- le .js est important sous Vite

pdfMake.vfs = pdfFonts.pdfMake ? pdfFonts.pdfMake.vfs : pdfFonts.vfs;

export default function Deconte() {
  const [search, setSearch] = useState("");

  const deconte = [
    {
      id: 1,
      enseignantResponsable: "Randria",
      et: 20,
      ed: 15,
      ep: 10,
      heureComplementaire: 5,
      tauxHoraire: 50,
      montantTotal: 2000
    },
    {
      id: 2,
      enseignantResponsable: "Rakoto",
      et: 18,
      ed: 12,
      ep: 8,
      heureComplementaire: 4,
      tauxHoraire: 45,
      montantTotal: 1800
    },
    {
      id: 3,
      enseignantResponsable: "Rasoana",
      et: 22,
      ed: 14,
      ep: 9,
      heureComplementaire: 6,
      tauxHoraire: 55,
      montantTotal: 2200
    }
  ];

  const filtered = deconte.filter((e) =>
    `${e.nom} ${e.prenom}`.toLowerCase().includes(search.toLowerCase())
  );

  const exportPDF = () => {
    const body = [
      [
        { text: "Code", bold: true, fontSize: 9.6 },
        { text: "Enseignant Responsable", bold: true, fontSize: 9.6 },
        { text: "ET", bold: true, fontSize: 9.6 },
        { text: "ED", bold: true, fontSize: 9.6 },
        { text: "EP", bold: true, fontSize: 9.6 },
        { text: "Heure Complémentaire", bold: true, fontSize: 9.6 },
        { text: "Taux Horaire", bold: true, fontSize: 9.6 },
        { text: "Montant Total", bold: true, fontSize: 9.6 }
      ],
      ...filtered.map((e) => [
        { text: e.id.toString(), fontSize: 9.6 },
        { text: e.enseignantResponsable, fontSize: 9.6 },
        { text: e.et.toString(), fontSize: 9.6 },
        { text: e.ed.toString(), fontSize: 9.6 },
        { text: e.ep.toString(), fontSize: 9.6 },
        { text: e.heureComplementaire.toString(), fontSize: 9.6 },
        { text: e.tauxHoraire.toString(), fontSize: 9.6 },
        { text: e.montantTotal.toString(), fontSize: 9.6 }
      ])
    ];

    const docDefinition = {
      pageSize: "A4",
      pageOrientation: "landscape",
      pageMargins: [14.17, 14.17, 14.17, 14.17], // 0.5 cm

      header: {
        text: "Liste des Enseignants",
        alignment: "center",
        fontSize: 14, // header plus grand
        bold: true,
        margin: [0, 10, 0, 10]
      },

      content: [
        {
          table: {
            headerRows: 1,
            widths: ["auto", "*", "auto", "auto", "auto", "*", "*", "*"],
            body: body
          },
          layout: {
            hLineWidth: () => 0.5, // largeur horizontale
            vLineWidth: () => 0.5, // largeur verticale
            hLineColor: () => "#000",
            vLineColor: () => "#000",
            paddingLeft: () => 4,
            paddingRight: () => 4,
            paddingTop: () => 2,
            paddingBottom: () => 2
          }
        }
      ]
    };

    pdfMake.createPdf(docDefinition).download("decomptes.pdf");
  };

  return (
    <div style={{ padding: "24px" }}>
      <Card elevation={3} style={{ borderRadius: "16px" }}>
        <CardHeader>
          <h2 style={{ fontSize: "24px", fontWeight: 600, margin: 0 }}>Gestion des Décomptes</h2>
        </CardHeader>

        <CardContent>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
            <TextField
              label="Rechercher un décompte"
              variant="outlined"
              size="small"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: "260px" }}
            />

            <div style={{ display: "flex", gap: "10px" }}>
              <Button variant="outlined" color="secondary" onClick={exportPDF}>
                Exporter PDF
              </Button>
              <Button variant="contained" color="primary" style={{ borderRadius: "10px" }}>
                Ajouter un décompte
              </Button>
            </div>
          </div>

          <TableContainer component={Paper} elevation={0}>
            <Table>
              <TableHead>
                <TableRow style={{ background: "#f5f5f5" }}>
                  <TableCell>
                    <strong>ID</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Enseignant responsable</strong>
                  </TableCell>
                  <TableCell>
                    <strong>ET</strong>
                  </TableCell>
                  <TableCell>
                    <strong>ED</strong>
                  </TableCell>
                  <TableCell>
                    <strong>EP</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Heure Complémentaire</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Taux horaire</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Montant total</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Actions</strong>
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filtered.map((e) => (
                  <TableRow key={e.id} hover>
                    <TableCell>{e.id}</TableCell>
                    <TableCell>{e.enseignantResponsable}</TableCell>
                    <TableCell>{e.et}</TableCell>
                    <TableCell>{e.ed}</TableCell>
                    <TableCell>{e.ep}</TableCell>
                    <TableCell>{e.heureComplementaire}</TableCell>
                    <TableCell>{e.tauxHoraire}</TableCell>
                    <TableCell>{e.montantTotal}</TableCell>
                    <TableCell>
                      <IconButton color="primary" size="small" style={{ marginRight: "8px" }}>
                        <EditIcon />
                      </IconButton>

                      <IconButton color="error" size="small">
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </div>
  );
}
