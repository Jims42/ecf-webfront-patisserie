/* ECF Patisserie */
import { createApp } from "https://unpkg.com/vue@3/dist/vue.esm-browser.js";
const app = {
  data() {
    return {
      myData: [],
      erreur: null,
      tabFiltre: [],
      nouveauRab: [],
tabMoy:[],
      annee: "édition 2026",
      typeConcour: "concours annuel",
    };
  },
  async mounted() {
    fetch("./data/concours.json")
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        this.myData = data;
        this.filtreCarte(this.myData);
        // console.log(this.myData);
        // console.log(this.tabFiltre);
      this.tabMoy=  this.filtreNote(this.myData);
      console.log(this.tabMoy)
        console.log(this.nouveauRab);
      })
      .catch((err) => {
        this.erreur = err.message;
      });
  },
  methods: {
    filtreCarte(data) {
      this.tabFiltre = data
        .filter((item) => item.jury === "Hélène Mercier")
        .map((trier) => ({
          candidate: trier.candidate,
          pastry: trier.pastry,
          image: "./data/" + trier.image,
        }));
      return this.tabFiltre;
    },
    formaterCasse(texte) {
      if (!texte) return "";
      return texte.charAt(0).toUpperCase() + texte.slice(1).toLowerCase();
    },
    filtreNote(data) {
      this.nouveauRab = data.forEach((element) => {
        element
          .filter((tri) => tri.candidate)
          .map((tri)=>({
              candidate: tri.candidate,
              pastry: tri.pastry,
              grade: [
                calculMyenne(tri.taste),
                calculMyenne(tri.presentation),
                calculMyenne(tri.originality),
              ],
            }),
          );
      });
      return this.nouveauRab;
    },
    // filtreNote(data,tab,name){
    //     tab=data.filter((item)=>item.candidate===name)
  },
  computed: {
    legende() {
      return (
        this.formaterCasse(this.typeConcour) +
        " - " +
        this.formaterCasse(this.annee)
      );
    },
    calculMyenne(donnee) {
      let moyenne = donnee.reduce((accumulator, note) => accumulator + note, 0);
      return Math.round((moyenne / donnee.length));
    },
  },
};
createApp(app).mount("#app");
