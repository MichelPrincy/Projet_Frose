import { useState, useEffect } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  CardHeader,
  TextField,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination // 🆕 Importation nécessaire pour la pagination
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

// PDF Make
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts.js";
pdfMake.vfs = pdfFonts.pdfMake ? pdfFonts.pdfMake.vfs : pdfFonts.vfs;

export default function Vhoraire() {
  const [search, setSearch] = useState("");
  const [vhoraires, setVhoraires] = useState([]);
  const API_URL = "http://localhost:3000/vhoraire";

  // 🆕 ÉTATS POUR LA PAGINATION
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(15); // Limite par défaut à 15

  // États pour la Modal
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("add");

  const emptyForm = {
    idhoraire: null,
    uniteEnseignement: "",
    nomMatiere: "",
    semestre: "",
    et: "",
    ed: "",
    ep: ""
  };
  const [currentData, setCurrentData] = useState(emptyForm);

  // 1. CHARGEMENT DES DONNÉES
  const fetchVhoraires = async () => {
    try {
      const response = await axios.get(API_URL);
      setVhoraires(response.data);
    } catch (error) {
      console.error("Erreur chargement :", error);
    }
  };

  useEffect(() => {
    fetchVhoraires();
  }, []);

  // 🆕 GESTION DU CHANGEMENT DE PAGE
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  // 🆕 GESTION DU CHANGEMENT DE LIGNES PAR PAGE
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // 🆕 RÉINITIALISER LA PAGE À 0 LORS D'UNE RECHERCHE
  // Si on est page 3 et qu'on cherche un truc qui n'a qu'1 résultat, il faut revenir page 0
  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(0);
  };

  // OUVERTURE MODAL AJOUT
  const handleOpenAdd = () => {
    setMode("add");
    setCurrentData(emptyForm);
    setOpen(true);
  };

  // OUVERTURE MODAL EDIT
  const handleOpenEdit = (row) => {
    setMode("edit");
    setCurrentData(row);
    setOpen(true);
  };

  // SAUVEGARDE
  const handleSave = async () => {
    try {
      const payload = {
        ...currentData,
        et: Number(currentData.et),
        ed: Number(currentData.ed),
        ep: Number(currentData.ep)
      };

      if (mode === "add") {
        const { idhoraire, ...dataToSend } = payload;
        await axios.post(API_URL, dataToSend);
      } else {
        await axios.patch(`${API_URL}/${currentData.idhoraire}`, payload);
      }

      fetchVhoraires();
      setOpen(false);
    } catch (error) {
      console.error("Erreur sauvegarde :", error);
      alert("Erreur lors de l'enregistrement");
    }
  };

  // SUPPRESSION
  const handleDelete = async (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce volume horaire ?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchVhoraires();
      } catch (error) {
        console.error("Erreur suppression :", error);
      }
    }
  };

  // Filtrage global
  const filtered = vhoraires.filter((e) =>
    `${e.uniteEnseignement} ${e.nomMatiere}`.toLowerCase().includes(search.toLowerCase())
  );

  // 🆕 DONNÉES À AFFICHER APRÈS PAGINATION
  // On découpe le tableau 'filtered' en fonction de la page actuelle et du nombre de lignes
  const paginatedData = filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  // Export PDF
  const exportPDF = () => {
    const body = [
      [
        { text: "ID", bold: true, fontSize: 10 },
        { text: "Unité d'Enseignement", bold: true, fontSize: 10 },
        { text: "Matière", bold: true, fontSize: 10 },
        { text: "Semestre", bold: true, fontSize: 10 },
        { text: "ET", bold: true, fontSize: 10 },
        { text: "ED", bold: true, fontSize: 10 },
        { text: "EP", bold: true, fontSize: 10 }
      ],
      ...filtered.map((e) => [
        { text: e.idhoraire?.toString() || "", fontSize: 10 },
        { text: e.uniteEnseignement, fontSize: 10 },
        { text: e.nomMatiere, fontSize: 10 },
        { text: e.semestre, fontSize: 10 },
        { text: e.et?.toString() || "0", fontSize: 10 },
        { text: e.ed?.toString() || "0", fontSize: 10 },
        { text: e.ep?.toString() || "0", fontSize: 10 }
      ])
    ];

    const docDefinition = {
      pageSize: "A4",
      pageOrientation: "landscape",
      pageMargins: [14.17, 14.17, 14.17, 14.17],
      defaultStyle: { fontSize: 9.6 },
      header: {
        text: "Volumes Horaires",
        alignment: "center",
        fontSize: 14,
        bold: true,
        margin: [0, 10, 0, 10]
      },
      content: [
        {
          table: {
            headerRows: 1,
            widths: ["auto", "*", "*", "auto", "auto", "auto", "auto"],
            body: body
          },
          layout: {
            hLineWidth: () => 0.5,
            vLineWidth: () => 0.5,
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

    pdfMake.createPdf(docDefinition).download("volumes_horaires.pdf");
  };

  return (
    <div style={{ padding: "24px" }}>
      <Card elevation={3} style={{ borderRadius: "16px" }}>
        <CardHeader>
          <h2 style={{ fontSize: "24px", fontWeight: 600, margin: 0 }}>
            Gestion des Volumes Horaires
          </h2>
        </CardHeader>

        <CardContent>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
            <TextField
              label="Rechercher (UE ou Matière)"
              variant="outlined"
              size="small"
              value={search}
              onChange={handleSearchChange} // 🆕 Utilise la nouvelle fonction qui reset la page
              style={{ width: "260px" }}
            />
            <div style={{ display: "flex", gap: "10px" }}>
              <Button variant="outlined" color="secondary" onClick={exportPDF}>
                Exporter PDF
              </Button>
              <Button
                variant="contained"
                color="primary"
                style={{ borderRadius: "10px" }}
                onClick={handleOpenAdd}
              >
                Ajouter un volume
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
                    <strong>Unite d'enseignement</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Matière</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Semestre</strong>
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
                    <strong>Actions</strong>
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {/* 🆕 ON MAP SUR 'paginatedData' AU LIEU DE 'filtered' */}
                {paginatedData.map((e) => (
                  <TableRow key={e.idhoraire} hover>
                    <TableCell>{e.idhoraire}</TableCell>
                    <TableCell>{e.uniteEnseignement}</TableCell>
                    <TableCell>{e.nomMatiere}</TableCell>
                    <TableCell>{e.semestre}</TableCell>
                    <TableCell>{e.et}</TableCell>
                    <TableCell>{e.ed}</TableCell>
                    <TableCell>{e.ep}</TableCell>

                    <TableCell>
                      <IconButton color="primary" size="small" onClick={() => handleOpenEdit(e)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        color="error"
                        size="small"
                        onClick={() => handleDelete(e.idhoraire)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
                {/* 🆕 Si aucune donnée n'est trouvée */}
                {paginatedData.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} align="center">
                      Aucune donnée trouvée
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* 🆕 COMPOSANT DE PAGINATION */}
          <TablePagination
            component="div"
            count={filtered.length} // Le nombre total d'éléments (filtrés)
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            // Options du menu déroulant (avec 15 par défaut)
            rowsPerPageOptions={[5, 10, 15, 25, 50]}
            labelRowsPerPage="Lignes par page :"
          />
        </CardContent>
      </Card>

      {/* MODAL AJOUT/EDIT (inchangée) */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {mode === "add" ? "Ajouter un Volume Horaire" : "Modifier le Volume Horaire"}
        </DialogTitle>
        <DialogContent
          style={{ paddingTop: "10px", display: "flex", flexDirection: "column", gap: "15px" }}
        >
          <TextField
            label="Unité d'Enseignement"
            fullWidth
            value={currentData.uniteEnseignement}
            onChange={(e) => setCurrentData({ ...currentData, uniteEnseignement: e.target.value })}
          />
          <TextField
            label="Nom Matière"
            fullWidth
            value={currentData.nomMatiere}
            onChange={(e) => setCurrentData({ ...currentData, nomMatiere: e.target.value })}
          />
          <TextField
            label="Semestre"
            fullWidth
            value={currentData.semestre}
            onChange={(e) => setCurrentData({ ...currentData, semestre: e.target.value })}
          />
          <div style={{ display: "flex", gap: "10px" }}>
            <TextField
              label="Heures ET"
              type="number"
              fullWidth
              value={currentData.et}
              onChange={(e) => setCurrentData({ ...currentData, et: e.target.value })}
            />
            <TextField
              label="Heures ED"
              type="number"
              fullWidth
              value={currentData.ed}
              onChange={(e) => setCurrentData({ ...currentData, ed: e.target.value })}
            />
            <TextField
              label="Heures EP"
              type="number"
              fullWidth
              value={currentData.ep}
              onChange={(e) => setCurrentData({ ...currentData, ep: e.target.value })}
            />
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Annuler</Button>
          <Button variant="contained" onClick={handleSave}>
            {mode === "add" ? "Ajouter" : "Enregistrer"}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
