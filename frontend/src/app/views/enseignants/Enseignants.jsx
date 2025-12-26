import { useState, useEffect } from "react"; // 🆕 Ajout de useEffect
import axios from "axios"; // 🆕 Import Axios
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
  Paper
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts.js";
pdfMake.vfs = pdfFonts.pdfMake ? pdfFonts.pdfMake.vfs : pdfFonts.vfs;

export default function Enseignants() {
  const [search, setSearch] = useState("");
  const [enseignants, setEnseignants] = useState([]); // 🆕 Tableau vide au départ

  // 🆕 URL de ton API NestJS
  const API_URL = "http://localhost:3000/enseignants";

  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("add");

  // 🆕 Adaptation des champs pour correspondre à l'Entity TypeORM
  const [currentData, setCurrentData] = useState({
    idprof: null,
    nomprof: "",
    prenomprof: "",
    statut: "",
    grade: ""
  });

  // 🆕 CHARGEMENT DES DONNÉES (READ)
  const fetchEnseignants = async () => {
    try {
      const response = await axios.get(API_URL);
      setEnseignants(response.data);
    } catch (error) {
      console.error("Erreur lors du chargement :", error);
    }
  };

  // Appel initial au chargement de la page
  useEffect(() => {
    fetchEnseignants();
  }, []);

  // Filtrage (adapté avec les nouveaux noms de champs)
  const filtered = enseignants.filter((e) =>
    `${e.nomprof} ${e.prenomprof}`.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = () => {
    setMode("add");
    // 🆕 Reset avec les bons champs
    setCurrentData({ idprof: null, nomprof: "", prenomprof: "", statut: "", grade: "" });
    setOpen(true);
  };

  const handleEdit = (item) => {
    setMode("edit");
    setCurrentData(item);
    setOpen(true);
  };

  // 🆕 SAUVEGARDE (CREATE & UPDATE)
  const handleSave = async () => {
    try {
      if (mode === "add") {
        // POST : Création
        // On envoie tout sauf l'ID (généré par le back)
        const { idprof, ...dataToSend } = currentData;
        await axios.post(API_URL, dataToSend);
      } else {
        // PATCH : Modification
        await axios.patch(`${API_URL}/${currentData.idprof}`, currentData);
      }

      // On rafraîchit la liste et on ferme
      fetchEnseignants();
      setOpen(false);
    } catch (error) {
      console.error("Erreur lors de la sauvegarde :", error);
      alert("Une erreur est survenue.");
    }
  };

  // 🆕 SUPPRESSION (DELETE)
  const handleDelete = async (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer cet enseignant ?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchEnseignants(); // Rafraîchir la liste
      } catch (error) {
        console.error("Erreur suppression :", error);
      }
    }
  };

  // PDF Export (Adapté avec les nouveaux champs)
  const exportPDF = () => {
    const body = [
      [
        { text: "ID", bold: true, fontSize: 9.6 },
        { text: "Nom", bold: true, fontSize: 9.6 },
        { text: "Prénom", bold: true, fontSize: 9.6 },
        { text: "Statut", bold: true, fontSize: 9.6 },
        { text: "Grade", bold: true, fontSize: 9.6 }
      ],
      ...filtered.map((e) => [
        { text: e.idprof.toString(), fontSize: 9.6 }, // 🆕 idprof
        { text: e.nomprof, fontSize: 9.6 }, // 🆕 nomprof
        { text: e.prenomprof, fontSize: 9.6 }, // 🆕 prenomprof
        { text: e.statut, fontSize: 9.6 },
        { text: e.grade, fontSize: 9.6 }
      ])
    ];

    const docDefinition = {
      pageSize: "A4",
      pageOrientation: "landscape",
      pageMargins: [14.17, 14.17, 14.17, 14.17],
      header: {
        text: "Liste des Enseignants",
        alignment: "center",
        fontSize: 14,
        bold: true,
        margin: [0, 10, 0, 10]
      },
      content: [
        {
          table: { headerRows: 1, widths: ["auto", "*", "*", "*", "*"], body },
          layout: {
            hLineWidth: () => 0.5,
            vLineWidth: () => 0.5,
            paddingLeft: () => 4,
            paddingRight: () => 4,
            paddingTop: () => 2,
            paddingBottom: () => 2
          }
        }
      ]
    };

    pdfMake.createPdf(docDefinition).download("enseignants.pdf");
  };

  return (
    <div style={{ padding: "24px" }}>
      <Card elevation={3} style={{ borderRadius: "16px" }}>
        <CardHeader>
          <h2 style={{ fontSize: "24px", fontWeight: 600, margin: 0 }}>Gestion des Enseignants</h2>
        </CardHeader>
        <CardContent>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
            <TextField
              label="Rechercher un enseignant"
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

              <Button
                variant="contained"
                color="primary"
                onClick={handleAdd}
                style={{ borderRadius: "10px" }}
              >
                Ajouter un enseignant
              </Button>
            </div>
          </div>

          <TableContainer component={Paper} elevation={0}>
            <Table>
              <TableHead>
                <TableRow style={{ background: "#f5f5f5" }}>
                  <TableCell>ID</TableCell>
                  <TableCell>Nom</TableCell>
                  <TableCell>Prénom</TableCell>
                  <TableCell>Statut</TableCell>
                  <TableCell>Grade</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {/* 🆕 Utilisation des champs du backend */}
                {filtered.map((e) => (
                  <TableRow key={e.idprof} hover>
                    <TableCell>{e.idprof}</TableCell>
                    <TableCell>{e.nomprof}</TableCell>
                    <TableCell>{e.prenomprof}</TableCell>
                    <TableCell>{e.statut}</TableCell>
                    <TableCell>{e.grade}</TableCell>
                    <TableCell>
                      <IconButton color="primary" size="small" onClick={() => handleEdit(e)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton color="error" size="small" onClick={() => handleDelete(e.idprof)}>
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

      {/* MODAL ADD / EDIT */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {mode === "add" ? "Ajouter un enseignant" : "Modifier un enseignant"}
        </DialogTitle>

        <DialogContent
          style={{ display: "flex", flexDirection: "column", gap: "14px", marginTop: "10px" }}
        >
          {/* 🆕 Binding des inputs avec nomprof / prenomprof */}
          <TextField
            label="Nom"
            value={currentData.nomprof}
            onChange={(e) => setCurrentData({ ...currentData, nomprof: e.target.value })}
            fullWidth
          />
          <TextField
            label="Prénom"
            value={currentData.prenomprof}
            onChange={(e) => setCurrentData({ ...currentData, prenomprof: e.target.value })}
            fullWidth
          />
          <TextField
            label="Statut"
            value={currentData.statut}
            onChange={(e) => setCurrentData({ ...currentData, statut: e.target.value })}
            fullWidth
          />
          <TextField
            label="Grade"
            value={currentData.grade}
            onChange={(e) => setCurrentData({ ...currentData, grade: e.target.value })}
            fullWidth
          />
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
