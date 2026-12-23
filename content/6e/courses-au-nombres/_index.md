---
title: "Courses aux nombres"
linkTitle: "Course aux nombres"
description: "Calcul mental chronométré · 6ème"
layout: "courses"
courses:
  - num: 1
    date: "2026-09-07"
    has_correction: true
  - num: 2
    date: "2026-09-21"
    has_correction: true
  - num: 3
    date: "2026-10-05"
    has_correction: true
  - num: 4
    date: "2026-10-16"
    has_correction: true
  - num: 5
    date: "2026-11-09"
    has_correction: true
  - num: 6
    date: "2026-11-23"
    has_correction: true
  - num: 7
    date: "2026-12-07"
    has_correction: true
  - num: 8
    date: "2027-01-04"
    has_correction: false
  - num: 9
    date: "2027-01-18"
    has_correction: false
  - num: 10
    date: "2027-02-01"
    has_correction: false
  - num: 11
    date: "2027-03-01"
    has_correction: false
  - num: 12
    date: "2027-03-15"
    has_correction: false
  - num: 13
    date: "2027-03-29"
    has_correction: false
  - num: 14
    date: "2027-04-26"
    has_correction: false
  - num: 15
    date: "2027-05-10"
    has_correction: false
  - num: 16
    date: "2027-05-24"
    has_correction: false
  - num: 17
    date: "2027-06-07"
    has_correction: false
  - num: 18
    date: "2027-06-21"
    has_correction: false
  - num: 19
    has_correction: false
  - num: 20
    has_correction: false
  - num: 21
    has_correction: false

---

<!--
  Pour ajouter une nouvelle course :
  - copie un bloc dans la liste `courses:` ci-dessus
  - dépose le PDF dans `static/pdf/courses-au-nombres/` avec le nom :
       course-01.pdf            (énoncé)
       course-01-correction.pdf (correction, si has_correction: true)
  - les noms sont basés sur `num` (zéro-padding sur 2 chiffres)

  Champs disponibles par course :
    num            (obligatoire)  numéro de la course
    title          (optionnel)    titre — sinon "Course n°X"
    date           (optionnel)    semaine du, format YYYY-MM-DD
    has_correction (obligatoire)  true / false
    enonce_pdf     (optionnel)    nom de fichier custom pour l'énoncé
    correction_pdf (optionnel)    nom de fichier custom pour la correction
-->
