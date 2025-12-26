import React, { useState, useEffect, useMemo } from "react";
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
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid,
  Typography,
  Autocomplete,
  Divider,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Alert,
  ListSubheader,
  InputAdornment
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import AddIcon from "@mui/icons-material/Add";

// ✅ Import pdfmake
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts.js";
import SearchIcon from "@mui/icons-material/Search";

pdfMake.vfs = pdfFonts.pdfMake ? pdfFonts.pdfMake.vfs : pdfFonts.vfs;

const API_URL = "http://localhost:3000";

export default function Matieres() {
  // --- ÉTATS ---
  const [matieres, setMatieres] = useState([]);
  const [enseignants, setEnseignants] = useState([]);
  const [etudiants, setEtudiants] = useState([]);
  const [vhoraires, setVhoraires] = useState([]);

  const [search, setSearch] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // --- FORMULAIRE STATE ---
  const [current, setCurrent] = useState({
    idMatiere: null,
    idhoraire: "", // ID technique pour le Select
    nomMatiere: "", // Le vrai nom (string) à afficher/sauvegarder
    uniteEnseignement: "",
    semestre: "",
    selectedProfId: "",
    selectedEtudiantId: "",
    baseET: 0,
    baseED: 0,
    baseEP: 0,
    grET: 0,
    grED: 0,
    grEP: 0
  });

  // --- CHARGEMENT DES DONNÉES ---
  useEffect(() => {
    fetchAllData();
  }, []);

  const smallCell = {
    width: 200,
    minWidth: 100,
    px: 0.5,
    whiteSpace: "nowrap"
  };

  const mediumCell = {
    width: 350,
    minWidth: 100,
    px: 0.5,
    whiteSpace: "nowrap"
  };

  const actionCell = {
    width: 80,
    minWidth: 100,
    px: 0.5,
    whiteSpace: "nowrap"
  };

  const petitCell = {
    width: 70,
    minWidth: 100,
    px: 0.5,
    whiteSpace: "nowrap"
  };

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [resMat, resProf, resEtu, resVh] = await Promise.all([
        fetch(`${API_URL}/matieres`),
        fetch(`${API_URL}/enseignants`),
        fetch(`${API_URL}/etudiants`),
        fetch(`${API_URL}/vhoraire`)
      ]);

      const dataMat = await resMat.json();
      const dataProf = await resProf.json();
      const dataEtu = await resEtu.json();
      const dataVh = await resVh.json();

      setMatieres(dataMat);
      setEnseignants(dataProf);
      setEtudiants(dataEtu);
      setVhoraires(dataVh);
    } catch (err) {
      console.error("Erreur chargement API:", err);
      setError("Impossible de contacter le serveur.");
    } finally {
      setLoading(false);
    }
  };

  // ... à l'intérieur de votre composant ...

  // 1. État pour la recherche
  const [searchText, setSearchText] = useState("");

  // 2. Fonction pour empêcher le menu de se fermer quand on tape
  const handleSearchKeyDown = (e) => {
    if (e.key !== "Escape") {
      // Empêche le Select de capturer les touches (ex: espace)
      e.stopPropagation();
    }
  };

  // 3. Filtrer la liste des matières
  const filteredHoraires = useMemo(() => {
    return vhoraires.filter((prof) =>
      prof.nomMatiere.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [vhoraires, searchText]);

  const extractGroupNumber = (val) => {
    if (!val) return 0;
    if (typeof val === "number") return val;
    const match = val.match(/\d+/);
    return match ? parseInt(match[0]) : 1;
  };

  // --- CALCULS DYNAMIQUES ---
  const derivedStats = useMemo(() => {
    const vh = Number(current.baseET) + Number(current.baseED) + Number(current.baseEP);
    const totalET = Number(current.baseET) * Number(current.grET);
    const totalED = Number(current.baseED) * Number(current.grED);
    const totalEP = Number(current.baseEP) * Number(current.grEP);
    return { vh, totalET, totalED, totalEP };
  }, [current]);

  const filtered = matieres.filter(
    (m) =>
      m.nomMatiere.toLowerCase().includes(search.toLowerCase()) ||
      (m.idprof && m.idprof.nomprof.toLowerCase().includes(search.toLowerCase()))
  );

  // --- ACTIONS MODAL ---

  const openAddModal = () => {
    setEditing(false);
    setCurrent({
      idMatiere: null,
      idhoraire: "",
      nomMatiere: "",
      uniteEnseignement: "",
      semestre: "",
      selectedProfId: "",
      selectedEtudiantId: "",
      baseET: 0,
      baseED: 0,
      baseEP: 0,
      grET: 0,
      grED: 0,
      grEP: 0
    });
    setOpenModal(true);
  };

  const openEditModal = (matiere) => {
    setEditing(true);

    const etu = matiere.idetudiant;
    const grET = etu ? extractGroupNumber(etu.groupeET) : 0;
    const grED = etu ? extractGroupNumber(etu.groupeED) : 0;
    const grEP = etu ? extractGroupNumber(etu.groupeEP) : 0;

    setCurrent({
      idMatiere: matiere.idMatiere,

      // ✅ CORRECTION 1 : On récupère l'ID pour le Select, et le Nom String pour le backend
      idhoraire: matiere.idhoraire ? matiere.idhoraire.idhoraire : "",
      nomMatiere: matiere.idhoraire ? matiere.idhoraire.nomMatiere : "", // Ici on prend le vrai nom

      uniteEnseignement: matiere.uniteEnseignement,
      semestre: matiere.semestre,
      selectedProfId: matiere.idprof ? matiere.idprof.idprof : "",
      selectedEtudiantId: matiere.idetudiant ? matiere.idetudiant.idetudiant : "",
      baseET: matiere.idhoraire ? matiere.idhoraire.et : 0,
      baseED: matiere.idhoraire ? matiere.idhoraire.ed : 0,
      baseEP: matiere.idhoraire ? matiere.idhoraire.ep : 0,
      grET,
      grED,
      grEP
    });
    setOpenModal(true);
  };

  const handleSave = async () => {
    const payload = {
      nomMatiere: current.nomMatiere, // On envoie bien la string
      uniteEnseignement: current.uniteEnseignement,
      semestre: current.semestre,
      idprof: current.selectedProfId,
      idetudiant: current.selectedEtudiantId,
      idhoraire: current.idhoraire,
      baseET: Number(current.baseET),
      baseED: Number(current.baseED),
      baseEP: Number(current.baseEP)
    };

    try {
      let response;
      if (editing) {
        response = await fetch(`${API_URL}/matieres/${current.idMatiere}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      } else {
        response = await fetch(`${API_URL}/matieres`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      }

      if (response.ok) {
        const updatedList = await fetch(`${API_URL}/matieres`).then((res) => res.json());
        setMatieres(updatedList);
        setOpenModal(false);
      } else {
        alert("Erreur lors de l'enregistrement");
      }
    } catch (error) {
      console.error(error);
      alert("Erreur serveur");
    }
  };

  const deleteMatiere = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette matière ?")) return;
    try {
      await fetch(`${API_URL}/matieres/${id}`, { method: "DELETE" });
      setMatieres(matieres.filter((m) => m.idMatiere !== id));
    } catch (error) {
      console.error(error);
      alert("Erreur lors de la suppression");
    }
  };

  // ✅ CORRECTION 2 : Gestion du changement de sélection vhoraire
  const handleMatiereChange = (e) => {
    const selectedId = e.target.value;
    const matiereSelect = vhoraires.find((v) => v.idhoraire === selectedId);

    if (matiereSelect) {
      setCurrent({
        ...current,
        idhoraire: selectedId, // On garde l'ID pour lier le select
        nomMatiere: matiereSelect.nomMatiere, // On extrait et stocke le NOM
        baseET: matiereSelect.et || 0,
        baseED: matiereSelect.ed || 0,
        baseEP: matiereSelect.ep || 0,
        uniteEnseignement: matiereSelect.uniteEnseignement || current.uniteEnseignement,
        semestre: matiereSelect.semestre || current.semestre
      });
    }
  };

  const handleEtudiantChange = (e) => {
    const etuId = e.target.value;
    const etu = etudiants.find((et) => et.idetudiant === etuId);
    if (etu) {
      setCurrent({
        ...current,
        selectedEtudiantId: etuId,
        grET: extractGroupNumber(etu.groupeET),
        grED: extractGroupNumber(etu.groupeED),
        grEP: extractGroupNumber(etu.groupeEP)
      });
    }
  };

  // --- EXPORT PDF (Simplifié pour la lisibilité) ---
  const exportPDF = () => {
    const body = [];
    body.push([
      { text: "CE", bold: true, fontSize: 8, rowSpan: 2 },
      { text: "Enseignant Responsable", bold: true, fontSize: 8, rowSpan: 2 },
      { text: "EC (Matière)", bold: true, fontSize: 8, rowSpan: 2 },
      { text: "Sem", bold: true, fontSize: 8, rowSpan: 2 },
      { text: "VH", bold: true, fontSize: 8, rowSpan: 2 },
      { text: "ET", bold: true, fontSize: 8, colSpan: 3, alignment: "center" },
      {},
      {},
      { text: "ED", bold: true, fontSize: 8, colSpan: 3, alignment: "center" },
      {},
      {},
      { text: "EP", bold: true, fontSize: 8, colSpan: 3, alignment: "center" },
      {},
      {}
    ]);
    body.push([
      {},
      {},
      {},
      {},
      {},
      { text: "Base", fontSize: 8 },
      { text: "GR", fontSize: 8 },
      { text: "Total", fontSize: 8 },
      { text: "Base", fontSize: 8 },
      { text: "GR", fontSize: 8 },
      { text: "Total", fontSize: 8 },
      { text: "Base", fontSize: 8 },
      { text: "GR", fontSize: 8 },
      { text: "Total", fontSize: 8 }
    ]);

    filtered.forEach((m) => {
      if (!m.idhoraire || !m.idetudiant || !m.idprof) return;
      const grET = extractGroupNumber(m.idetudiant.groupeET);
      const grED = extractGroupNumber(m.idetudiant.groupeED);
      const grEP = extractGroupNumber(m.idetudiant.groupeEP);
      const vh = m.idhoraire.et + m.idhoraire.ed + m.idhoraire.ep;

      body.push([
        { text: "V" + m.idprof.idprof, fontSize: 8 },
        { text: `${m.idprof.nomprof} ${m.idprof.prenomprof}`, fontSize: 8 },
        { text: m.nomMatiere, fontSize: 8 },
        { text: m.semestre, fontSize: 8 },
        { text: vh.toString(), fontSize: 8, bold: true },
        { text: m.idhoraire.et, fontSize: 8 },
        { text: grET, fontSize: 8 },
        { text: m.idhoraire.et * grET, fontSize: 8, bold: true },
        { text: m.idhoraire.ed, fontSize: 8 },
        { text: grED, fontSize: 8 },
        { text: m.idhoraire.ed * grED, fontSize: 8, bold: true },
        { text: m.idhoraire.ep, fontSize: 8 },
        { text: grEP, fontSize: 8 },
        { text: m.idhoraire.ep * grEP, fontSize: 8, bold: true }
      ]);
    });

    const docDefinition = {
      pageSize: "A4",
      pageOrientation: "landscape",
      content: [
        { text: "Répartition des charges horaires", style: "header" },
        {
          table: {
            headerRows: 2,
            widths: ["auto", "*", "*", "auto", "auto", 25, 20, 25, 25, 20, 25, 25, 20, 25],
            body: body
          }
        }
      ],
      styles: { header: { fontSize: 18, bold: true, margin: [0, 0, 0, 10] } }
    };
    pdfMake.createPdf(docDefinition).download("charge_horaire.pdf");
  };

  return (
    <div style={{ padding: "24px" }}>
      <Card elevation={3} sx={{ borderRadius: 3 }}>
        <CardHeader
          title="Gestion des Charges Horaires"
          titleTypographyProps={{ variant: "h5", fontWeight: "bold" }}
          sx={{ bgcolor: "#f5f5f5", borderBottom: "1px solid #e0e0e0" }}
        />

        <CardContent>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "20px",
              flexWrap: "wrap",
              gap: 10
            }}
          >
            <TextField
              label="Rechercher (Matière ou Prof)"
              variant="outlined"
              size="small"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ width: 300 }}
            />
            <div style={{ display: "flex", gap: "10px" }}>
              <Button
                variant="outlined"
                color="error"
                startIcon={<PictureAsPdfIcon />}
                onClick={exportPDF}
              >
                PDF
              </Button>
              <Button
                variant="contained"
                color="primary"
                startIcon={<AddIcon />}
                onClick={openAddModal}
              >
                Nouvelle Matière
              </Button>
            </div>
          </div>

          {loading ? (
            <div style={{ textAlign: "center", padding: "20px" }}>
              <CircularProgress />
            </div>
          ) : (
            <TableContainer component={Paper} elevation={0} sx={{ border: "1px solid #e0e0e0" }}>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ bgcolor: "#eeeeee" }}>
                    <TableCell
                      rowSpan={2}
                      sx={{ ...mediumCell, fontWeight: "bold", borderRight: "1px solid #ccc" }}
                    >
                      Enseignant Responsable
                    </TableCell>
                    <TableCell
                      rowSpan={2}
                      sx={{ ...mediumCell, fontWeight: "bold", borderRight: "1px solid #ccc" }}
                    >
                      Matière
                    </TableCell>
                    <TableCell
                      rowSpan={2}
                      sx={{ ...petitCell, fontWeight: "bold", borderRight: "1px solid #ccc" }}
                    >
                      Sem
                    </TableCell>
                    <TableCell
                      rowSpan={2}
                      sx={{ ...petitCell, fontWeight: "bold", borderRight: "1px solid #ccc" }}
                    >
                      VH
                    </TableCell>
                    <TableCell
                      colSpan={3}
                      align="center"
                      sx={{
                        ...smallCell,
                        fontWeight: "bold",
                        borderRight: "1px solid #ccc",
                        bgcolor: "#e3f2fd"
                      }}
                    >
                      ET (Cours)
                    </TableCell>
                    <TableCell
                      colSpan={3}
                      align="center"
                      sx={{
                        ...smallCell,
                        fontWeight: "bold",
                        borderRight: "1px solid #ccc",
                        bgcolor: "#fff3e0"
                      }}
                    >
                      ED (TD)
                    </TableCell>
                    <TableCell
                      colSpan={3}
                      align="center"
                      sx={{
                        ...smallCell,
                        fontWeight: "bold",
                        borderRight: "1px solid #ccc",
                        bgcolor: "#e8f5e9"
                      }}
                    >
                      EP (TP)
                    </TableCell>
                    <TableCell
                      rowSpan={2}
                      align="center"
                      sx={{ ...actionCell, fontWeight: "bold" }}
                    >
                      Actions
                    </TableCell>
                  </TableRow>
                  <TableRow sx={{ bgcolor: "#f5f5f5" }}>
                    {["Base", "GR", "Total", "Base", "GR", "Total", "Base", "GR", "Total"].map(
                      (l, i) => (
                        <TableCell
                          key={i}
                          align="center"
                          sx={{
                            fontSize: "0.75rem",
                            borderRight: (i + 1) % 3 === 0 ? "1px solid #ccc" : "none"
                          }}
                        >
                          {l}
                        </TableCell>
                      )
                    )}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filtered.map((m) => {
                    if (!m.idprof || !m.idetudiant || !m.idhoraire) return null;
                    const grET = extractGroupNumber(m.idetudiant.groupeET);
                    const grED = extractGroupNumber(m.idetudiant.groupeED);
                    const grEP = extractGroupNumber(m.idetudiant.groupeEP);

                    return (
                      <TableRow key={m.idMatiere} hover>
                        <TableCell sx={{ borderRight: "1px solid #f0f0f0" }}>
                          <Typography variant="body2" fontWeight="bold">
                            {m.idprof.nomprof}
                          </Typography>
                          <Typography variant="caption">{m.idprof.prenomprof}</Typography>
                        </TableCell>

                        {/* ✅ Affichage correct du nomMatiere */}
                        <TableCell sx={{ borderRight: "1px solid #f0f0f0" }}>
                          {m.nomMatiere} <br />
                          <span style={{ fontSize: "0.7em", color: "#666" }}>
                            {m.idetudiant.parcours} {m.idetudiant.niveau} {m.idetudiant.lieu}
                          </span>
                        </TableCell>

                        <TableCell sx={{ borderRight: "1px solid #f0f0f0" }}>
                          {m.semestre}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontWeight: "bold",
                            color: "#1976d2",
                            borderRight: "1px solid #f0f0f0"
                          }}
                        >
                          {m.idhoraire.et + m.idhoraire.ed + m.idhoraire.ep}
                        </TableCell>
                        <TableCell align="center">{m.idhoraire.et}</TableCell>
                        <TableCell align="center" sx={{ color: "#666" }}>
                          {grET}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ fontWeight: "bold", borderRight: "1px solid #f0f0f0" }}
                        >
                          {m.idhoraire.et * grET}
                        </TableCell>
                        <TableCell align="center">{m.idhoraire.ed}</TableCell>
                        <TableCell align="center" sx={{ color: "#666" }}>
                          {grED}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ fontWeight: "bold", borderRight: "1px solid #f0f0f0" }}
                        >
                          {m.idhoraire.ed * grED}
                        </TableCell>
                        <TableCell align="center">{m.idhoraire.ep}</TableCell>
                        <TableCell align="center" sx={{ color: "#666" }}>
                          {grEP}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ fontWeight: "bold", borderRight: "1px solid #f0f0f0" }}
                        >
                          {m.idhoraire.ep * grEP}
                        </TableCell>
                        <TableCell align="center">
                          <IconButton color="primary" size="small" onClick={() => openEditModal(m)}>
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            color="error"
                            size="small"
                            onClick={() => deleteMatiere(m.idMatiere)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      {/* === MODAL === */}
      <Dialog open={openModal} onClose={() => setOpenModal(false)} fullWidth maxWidth="md">
        <DialogTitle sx={{ fontWeight: "bold", bgcolor: "#1976d2", color: "white" }}>
          {editing ? "Modifier la Matière" : "Ajouter une Matière"}
        </DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <Autocomplete
                size="small"
                options={enseignants}
                getOptionLabel={(prof) => `${prof.nomprof} ${prof.prenomprof} (${prof.grade})`}
                value={enseignants.find((p) => p.idprof === current.selectedProfId) || null}
                onChange={(event, newValue) => {
                  setCurrent({
                    ...current,
                    selectedProfId: newValue ? newValue.idprof : ""
                  });
                }}
                filterOptions={(options, { inputValue }) =>
                  options.filter((prof) =>
                    `${prof.nomprof} ${prof.prenomprof} ${prof.grade}`
                      .toLowerCase()
                      .includes(inputValue.toLowerCase())
                  )
                }
                renderInput={(params) => (
                  <TextField {...params} label="Enseignant Responsable" fullWidth />
                )}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <FormControl fullWidth size="small">
                <InputLabel>Classe (Étudiants)</InputLabel>
                <Select
                  value={current.selectedEtudiantId}
                  label="Classe (Étudiants)"
                  onChange={handleEtudiantChange}
                >
                  {etudiants.map((et) => (
                    <MenuItem key={et.idetudiant} value={et.idetudiant}>
                      {et.parcours} - {et.niveau} - {et.lieu} ({et.anneeU})
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* ✅ CORRECTION 3 : Le Select est lié à l'ID (current.idhoraire) mais affiche le nom */}
            <Grid item xs={6}>
              <FormControl fullWidth size="small">
                <InputLabel>Nom Matière</InputLabel>
                <Select
                  value={current.idhoraire || ""}
                  label="Nom Matiere"
                  onChange={handleMatiereChange}
                  // Optionnel: empêche le focus automatique sur le premier élément de la liste
                  // pour laisser le focus sur la barre de recherche si vous ajoutez autoFocus
                  MenuProps={{ autoFocus: false }}
                  renderValue={(selected) => {
                    // Pour afficher correctement la valeur sélectionnée même si elle est filtrée
                    const selectedItem = vhoraires.find((v) => v.idhoraire === selected);
                    return selectedItem ? selectedItem.nomMatiere : "";
                  }}
                >
                  {/* --- BARRE DE RECHERCHE DANS LA LISTE --- */}
                  <ListSubheader>
                    <TextField
                      size="small"
                      autoFocus
                      placeholder="Rechercher..."
                      fullWidth
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchIcon fontSize="small" />
                          </InputAdornment>
                        )
                      }}
                      variant="standard"
                      value={searchText}
                      onChange={(e) => setSearchText(e.target.value)}
                      onKeyDown={handleSearchKeyDown}
                    />
                  </ListSubheader>

                  {/* --- LISTE FILTRÉE --- */}
                  {filteredHoraires.map((prof) => (
                    <MenuItem key={prof.idhoraire} value={prof.idhoraire}>
                      {prof.nomMatiere}
                    </MenuItem>
                  ))}

                  {/* Message si aucun résultat */}
                  {filteredHoraires.length === 0 && <MenuItem disabled>Aucun résultat</MenuItem>}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={3}>
              <TextField
                fullWidth
                size="small"
                label="UE"
                value={current.uniteEnseignement}
                onChange={(e) => setCurrent({ ...current, uniteEnseignement: e.target.value })}
              />
            </Grid>
            <Grid item xs={3}>
              <TextField
                fullWidth
                size="small"
                label="Semestre"
                value={current.semestre}
                onChange={(e) => setCurrent({ ...current, semestre: e.target.value })}
              />
            </Grid>

            <Grid item xs={12}>
              <Divider sx={{ my: 2 }}>Volume Horaire (Saisie des Bases)</Divider>
            </Grid>

            {/* ET */}
            <Grid item xs={3}>
              <Typography variant="subtitle2" color="primary">
                Théorique (ET)
              </Typography>
            </Grid>
            <Grid item xs={3}>
              <TextField
                type="number"
                size="small"
                label="Base ET"
                fullWidth
                value={current.baseET}
                onChange={(e) => setCurrent({ ...current, baseET: e.target.value })}
              />
            </Grid>
            <Grid item xs={3}>
              <TextField disabled size="small" label="Groupe ET" fullWidth value={current.grET} />
            </Grid>
            <Grid item xs={3}>
              <TextField
                disabled
                size="small"
                label="Total ET"
                fullWidth
                value={derivedStats.totalET}
                sx={{ bgcolor: "#f0f0f0" }}
              />
            </Grid>

            {/* ED */}
            <Grid item xs={3}>
              <Typography variant="subtitle2" color="secondary">
                Dirigé (ED)
              </Typography>
            </Grid>
            <Grid item xs={3}>
              <TextField
                type="number"
                size="small"
                label="Base ED"
                fullWidth
                value={current.baseED}
                onChange={(e) => setCurrent({ ...current, baseED: e.target.value })}
              />
            </Grid>
            <Grid item xs={3}>
              <TextField disabled size="small" label="Groupe ED" fullWidth value={current.grED} />
            </Grid>
            <Grid item xs={3}>
              <TextField
                disabled
                size="small"
                label="Total ED"
                fullWidth
                value={derivedStats.totalED}
                sx={{ bgcolor: "#f0f0f0" }}
              />
            </Grid>

            {/* EP */}
            <Grid item xs={3}>
              <Typography variant="subtitle2" color="success.main">
                Pratique (EP)
              </Typography>
            </Grid>
            <Grid item xs={3}>
              <TextField
                type="number"
                size="small"
                label="Base EP"
                fullWidth
                value={current.baseEP}
                onChange={(e) => setCurrent({ ...current, baseEP: e.target.value })}
              />
            </Grid>
            <Grid item xs={3}>
              <TextField disabled size="small" label="Groupe EP" fullWidth value={current.grEP} />
            </Grid>
            <Grid item xs={3}>
              <TextField
                disabled
                size="small"
                label="Total EP"
                fullWidth
                value={derivedStats.totalEP}
                sx={{ bgcolor: "#f0f0f0" }}
              />
            </Grid>

            <Grid item xs={12} sx={{ mt: 2, textAlign: "right" }}>
              <Typography variant="h6">
                VH Total (Base) : <strong>{derivedStats.vh} h</strong>
              </Typography>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenModal(false)} color="inherit">
            Annuler
          </Button>
          <Button onClick={handleSave} variant="contained" color="primary">
            Enregistrer
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
