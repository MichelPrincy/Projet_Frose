import { useState, useEffect } from "react"; // 🆕 useEffect
import axios from "axios"; // 🆕 axios
import {
  Card,
  CardContent,
  CardHeader,
  TextField,
  Button,
  IconButton,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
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

export default function Etudiants() {
  const [search, setSearch] = useState("");
  const [etudiants, setEtudiants] = useState([]); // 🆕 Tableau vide

  // 🆕 URL API
  const API_URL = "http://localhost:3000/etudiants";

  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);

  const [current, setCurrent] = useState(null);

  // 🆕 Adaptation des noms de champs au Backend (Entity)
  const emptyForm = {
    anneeU: "", // Remplace anneeUniversitaire
    lieu: "",
    mention: "",
    parcours: "",
    niveau: "",
    effectif: "",
    groupeET: "",
    groupeED: "",
    groupeEP: ""
  };

  const [form, setForm] = useState(emptyForm);

  // 🆕 CHARGEMENT (READ)
  const fetchEtudiants = async () => {
    try {
      const response = await axios.get(API_URL);
      setEtudiants(response.data);
    } catch (error) {
      console.error("Erreur chargement:", error);
    }
  };

  useEffect(() => {
    fetchEtudiants();
  }, []);

  // Ouvrir modal Ajout
  const handleOpenAdd = () => {
    setForm(emptyForm);
    setOpenAdd(true);
  };

  // Ouvrir modal Edit
  const handleOpenEdit = (etudiant) => {
    setCurrent(etudiant);
    setForm(etudiant);
    setOpenEdit(true);
  };

  // 🆕 AJOUT (CREATE)
  const handleAdd = async () => {
    try {
      // Conversion de l'effectif en nombre si nécessaire
      const payload = { ...form, effectif: Number(form.effectif) };
      await axios.post(API_URL, payload);
      fetchEtudiants(); // Rafraîchir la liste
      setOpenAdd(false);
    } catch (error) {
      console.error("Erreur ajout:", error);
    }
  };

  // 🆕 MODIFICATION (UPDATE)
  const handleEdit = async () => {
    try {
      const payload = { ...form, effectif: Number(form.effectif) };
      // Utilisation de idetudiant pour l'URL
      await axios.patch(`${API_URL}/${current.idetudiant}`, payload);
      fetchEtudiants();
      setOpenEdit(false);
    } catch (error) {
      console.error("Erreur modification:", error);
    }
  };

  // 🆕 SUPPRESSION (DELETE)
  const handleDelete = async (id) => {
    if (window.confirm("Voulez-vous supprimer cet étudiant ?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchEtudiants();
      } catch (error) {
        console.error("Erreur suppression:", error);
      }
    }
  };

  // Filtrage
  const filtered = etudiants.filter((e) =>
    `${e.mention} ${e.parcours} ${e.lieu}`.toLowerCase().includes(search.toLowerCase())
  );

  // 🆕 PDF Export (Champs mis à jour)
  const exportPDF = () => {
    const body = [];

    body.push([
      { text: "ID", bold: true, fontSize: 9.6, rowSpan: 2 },
      { text: "Annee universitaire", bold: true, fontSize: 9.6, rowSpan: 2 },
      { text: "Lieu", bold: true, fontSize: 9.6, rowSpan: 2 },
      { text: "Mention", bold: true, fontSize: 9.6, rowSpan: 2 },
      { text: "Parcours", bold: true, fontSize: 9.6, rowSpan: 2 },
      { text: "Niveau", bold: true, fontSize: 9.6, rowSpan: 2 },
      { text: "Effectif", bold: true, fontSize: 9.6, rowSpan: 2 },
      { text: "Groupe", bold: true, fontSize: 9.6, colSpan: 3, alignment: "center" },
      {},
      {}
    ]);

    body.push([
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      { text: "ET", bold: true, fontSize: 9.6 },
      { text: "ED", bold: true, fontSize: 9.6 },
      { text: "EP", bold: true, fontSize: 9.6 }
    ]);

    filtered.forEach((e) => {
      body.push([
        { text: e.id, fontSize: 9.6 },
        { text: e.anneeU, fontSize: 9.6 },
        { text: e.lieu, fontSize: 9.6 },
        { text: e.mention, fontSize: 9.6 },
        { text: e.parcours, fontSize: 9.6 },
        { text: e.niveau.toString(), fontSize: 9.6 },
        { text: e.effectif.toString(), fontSize: 9.6 },
        { text: e.groupeET.toString(), fontSize: 9.6 },
        { text: e.groupeED.toString(), fontSize: 9.6 },
        { text: e.groupeEP.toString(), fontSize: 9.6 }
      ]);
    });

    const docDefinition = {
      pageSize: "A4",
      pageOrientation: "landscape",
      pageMargins: [14.17, 14.17, 14.17, 14.17],
      defaultStyle: { fontSize: 9.6 },
      header: {
        text: "Répartition des Matières",
        alignment: "center",
        fontSize: 14,
        bold: true,
        margin: [0, 10, 0, 10]
      },
      content: [
        {
          table: {
            headerRows: 2,
            widths: ["auto", "auto", "*", "auto", "auto", "auto", "auto", "auto", "auto", "auto"],
            body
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

    pdfMake.createPdf(docDefinition).download("matieres.pdf");
  };

  return (
    <div style={{ padding: "24px" }}>
      <Card elevation={3} style={{ borderRadius: "16px" }}>
        <CardHeader>
          <h2 style={{ fontSize: "24px", fontWeight: 600, margin: 0 }}>Gestion des Etudiants</h2>
        </CardHeader>

        <CardContent>
          {/* SEARCH + BOUTONS */}
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
            <TextField
              label="Rechercher un étudiant"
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
                style={{ borderRadius: "10px" }}
                onClick={handleOpenAdd}
              >
                Ajouter un étudiant
              </Button>
            </div>
          </div>

          {/* TABLE */}
          <TableContainer component={Paper} elevation={0}>
            <Table>
              <TableHead>
                <TableRow style={{ background: "#f5f5f5" }}>
                  <TableCell rowSpan={2}>
                    <strong>ID</strong>
                  </TableCell>
                  <TableCell rowSpan={2}>
                    <strong>Année</strong>
                  </TableCell>
                  <TableCell rowSpan={2}>
                    <strong>Lieu</strong>
                  </TableCell>
                  <TableCell rowSpan={2}>
                    <strong>Mention</strong>
                  </TableCell>
                  <TableCell rowSpan={2}>
                    <strong>Parcours</strong>
                  </TableCell>
                  <TableCell rowSpan={2}>
                    <strong>Niveau</strong>
                  </TableCell>
                  <TableCell rowSpan={2}>
                    <strong>Effectif</strong>
                  </TableCell>
                  <TableCell align="center" colSpan={3}>
                    <strong>Groupe</strong>
                  </TableCell>
                  <TableCell rowSpan={2}>
                    <strong>Actions</strong>
                  </TableCell>
                </TableRow>
                <TableRow style={{ background: "#f5f5f5" }}>
                  <TableCell>
                    <strong>ET</strong>
                  </TableCell>
                  <TableCell>
                    <strong>ED</strong>
                  </TableCell>
                  <TableCell>
                    <strong>EP</strong>
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filtered.map((e) => (
                  <TableRow key={e.idetudiant} hover>
                    {/* 🆕 Utilisation des champs du Back */}
                    <TableCell>{e.idetudiant}</TableCell>
                    <TableCell>{e.anneeU}</TableCell>
                    <TableCell>{e.lieu}</TableCell>
                    <TableCell>{e.mention}</TableCell>
                    <TableCell>{e.parcours}</TableCell>
                    <TableCell>{e.niveau}</TableCell>
                    <TableCell>{e.effectif}</TableCell>
                    <TableCell>{e.groupeET}</TableCell>
                    <TableCell>{e.groupeED}</TableCell>
                    <TableCell>{e.groupeEP}</TableCell>

                    <TableCell>
                      <IconButton
                        color="primary"
                        size="small"
                        style={{ marginRight: "8px" }}
                        onClick={() => handleOpenEdit(e)}
                      >
                        <EditIcon />
                      </IconButton>

                      <IconButton
                        color="error"
                        size="small"
                        onClick={() => handleDelete(e.idetudiant)}
                      >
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

      {/* ------------------------ MODAL AJOUT ------------------------ */}
      <Dialog open={openAdd} onClose={() => setOpenAdd(false)} fullWidth maxWidth="sm">
        <DialogTitle>Ajouter un étudiant</DialogTitle>
        <DialogContent style={{ paddingTop: 12 }}>
          <FormInputs form={form} setForm={setForm} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAdd(false)}>Annuler</Button>
          <Button variant="contained" onClick={handleAdd}>
            Ajouter
          </Button>
        </DialogActions>
      </Dialog>

      {/* ------------------------ MODAL EDIT ------------------------ */}
      <Dialog open={openEdit} onClose={() => setOpenEdit(false)} fullWidth maxWidth="sm">
        <DialogTitle>Modifier un étudiant</DialogTitle>
        <DialogContent style={{ paddingTop: 12 }}>
          <FormInputs form={form} setForm={setForm} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEdit(false)}>Annuler</Button>
          <Button variant="contained" onClick={handleEdit}>
            Modifier
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

/* 🆕 Formulaire adapté avec les noms 'name' du Backend */
function FormInputs({ form, setForm }) {
  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div style={{ display: "grid", gap: "14px", marginTop: "10px" }}>
      <TextField
        label="Année Universitaire"
        name="anneeU" // Changé de anneeUniversitaire à anneeU
        fullWidth
        value={form.anneeU || ""}
        onChange={handle}
      />
      <TextField label="Lieu" name="lieu" fullWidth value={form.lieu || ""} onChange={handle} />
      <TextField
        label="Mention"
        name="mention"
        fullWidth
        value={form.mention || ""}
        onChange={handle}
      />
      <TextField
        label="Parcours"
        name="parcours"
        fullWidth
        value={form.parcours || ""}
        onChange={handle}
      />
      <TextField
        label="Niveau"
        name="niveau"
        fullWidth
        value={form.niveau || ""}
        onChange={handle}
      />

      <TextField
        label="Effectif"
        name="effectif"
        type="number"
        fullWidth
        value={form.effectif || ""}
        onChange={handle}
      />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px" }}>
        <TextField
          label="Groupe ET"
          name="groupeET"
          fullWidth
          value={form.groupeET || ""}
          onChange={handle}
        />
        <TextField
          label="Groupe ED"
          name="groupeED"
          fullWidth
          value={form.groupeED || ""}
          onChange={handle}
        />
        <TextField
          label="Groupe EP"
          name="groupeEP"
          fullWidth
          value={form.groupeEP || ""}
          onChange={handle}
        />
      </div>
    </div>
  );
}
