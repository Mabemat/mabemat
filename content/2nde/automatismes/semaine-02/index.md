---
title: "Semaine 2 - Ensembles de nombres et intervalles"
layout: "automatismes-2nde"
auto_number: 2
weight: 2
---

{{< auto2-seance type="classique" >}}

{{< auto2-exo numero="01" >}}
Parmi les nombres suivants, lesquels sont des entiers relatifs, c'est-à-dire appartiennent à $\mathbb{Z}$ ?

$$\begin{aligned}& \dfrac{-18}{3}\ ; \qquad 2{,}5\ ; \qquad \dfrac{7}{2}\ ; \\ & -\dfrac{25}{5}\ ; \qquad 0\end{aligned}$$
---CORR---
On commence par écrire chaque nombre sous sa forme la plus simple :

$$\dfrac{-18}{3}=-6 \qquad \dfrac{7}{2}=3{,}5 \qquad -\dfrac{25}{5}=-5$$

Un entier relatif est un nombre entier, positif ou négatif. On obtient :

$${\color{#4A5D7A}\dfrac{-18}{3}=-6\ ;\qquad -\dfrac{25}{5}=-5\ ;\qquad 0}$$

Les nombres $2{,}5$ et $\dfrac{7}{2}=3{,}5$ sont décimaux mais ne sont pas entiers : ils appartiennent à $\mathbb{D}$ mais pas à $\mathbb{Z}$.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Traduire chacune des situations par un intervalle.

**a.** $x$ est un réel tel que $-3\leqslant x<7$.

**b.** $x$ est un réel strictement supérieur à $-2$.
---CORR---
**a.** La borne $-3$ est atteinte (inégalité large) : crochet fermé. La borne $7$ n'est pas atteinte (inégalité stricte) : crochet ouvert.

$$x\in{\color{#4A5D7A}\left[-3\,;\,7\right[}$$

**b.** « Strictement supérieur à $-2$ » se traduit par $x>-2$. Il n'y a pas de borne supérieure, et l'infini n'étant jamais atteint, le crochet de droite est toujours ouvert.

$$x\in{\color{#4A5D7A}\left]-2\,;\,+\infty\right[}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
On donne l'intervalle $I=\left]-\infty\,;\,5\right]$.

**a.** Traduire l'appartenance $x\in I$ par une inégalité.

**b.** Les nombres $5$ et $5{,}1$ appartiennent-ils à $I$ ?
---CORR---
**a.** Le crochet de droite est fermé, donc la borne $5$ fait partie de l'intervalle :

$$x\in I \iff {\color{#4A5D7A}x\leqslant 5}$$

**b.** $5\leqslant 5$ est vraie, donc ${\color{#4A5D7A}5\in I}$.

$5{,}1\leqslant 5$ est fausse, donc ${\color{#4A5D7A}5{,}1\notin I}$.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Calculer et donner le résultat sous forme d'une fraction irréductible :

$$\dfrac{3}{4}-\dfrac{5}{6}$$
---CORR---
On cherche un dénominateur commun à $4$ et $6$ : c'est $12$.

$$\begin{aligned}\dfrac{3}{4}-\dfrac{5}{6} &= \dfrac{3{\color{#4A5D7A}\boldsymbol{\times 3}}}{4{\color{#4A5D7A}\boldsymbol{\times 3}}}-\dfrac{5{\color{#4A5D7A}\boldsymbol{\times 2}}}{6{\color{#4A5D7A}\boldsymbol{\times 2}}} \\ &= \dfrac{9}{12}-\dfrac{10}{12} \\ &= \dfrac{9-10}{12} \\ &= {\color{#4A5D7A}-\dfrac{1}{12}}\end{aligned}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
On considère $A=\dfrac{3}{4-\dfrac{2}{5}}$. $A$ est égal à :

<div class="qcm-choix">
<span><strong>A.</strong> $\dfrac{18}{5}$</span>
<span><strong>B.</strong> $\dfrac{6}{5}$</span>
<span><strong>C.</strong> $\dfrac{5}{6}$</span>
<span><strong>D.</strong> $\dfrac{3}{18}$</span>
</div>
---CORR---
On calcule d'abord le dénominateur (en orange) en réduisant au même dénominateur, puis on divise par une fraction en multipliant par son inverse. Tout se fait dans le même calcul :

$$\begin{aligned}
A &= \dfrac{3}{\textcolor{#D36740}{4-\dfrac{2}{5}}} \\
&= \dfrac{3}{\textcolor{#D36740}{\dfrac{20}{5}-\dfrac{2}{5}}} \\
&= \dfrac{3}{\textcolor{#D36740}{\dfrac{18}{5}}} \\
&= 3\times\dfrac{5}{18} \\
&= \dfrac{15}{18} \\
&= \dfrac{\textcolor{#5E9B4B}{3}\times 5}{\textcolor{#5E9B4B}{3}\times 6} \\
&= \textcolor{#4A5D7A}{\dfrac{5}{6}}
\end{aligned}$$

<span class="rep">Réponse : C</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
Une durée de $96$ minutes correspond à :

<div class="qcm-choix">
<span><strong>A.</strong> $1{,}36$ heure</span>
<span><strong>B.</strong> $1{,}96$ heure</span>
<span><strong>C.</strong> $0{,}96$ heure</span>
<span><strong>D.</strong> $1{,}6$ heure</span>
</div>
---CORR---
Une heure vaut $60$ minutes. Pour convertir des minutes en heures, on divise donc par $60$ :

$$\begin{aligned}
96\div 60 &= \dfrac{96}{60} \\
&= \dfrac{8\times \cancel{12}}{5\times \cancel{12}} \\
&= \dfrac{8}{5} \\
&= {\color{#4A5D7A}1{,}6}\ \text{heure}
\end{aligned}$$

On peut vérifier : $1{,}6$ heure $=1$ heure $+\ 0{,}6\times 60=1$ heure et $36$ minutes, soit bien $96$ minutes.

<span class="rep">Réponse : D</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}

{{< auto2-seance type="devoir" >}}

{{< auto2-exo numero="01" >}}
Parmi les nombres suivants, lesquels sont des entiers relatifs, c'est-à-dire appartiennent à $\mathbb{Z}$ ?

$$\begin{aligned}& \dfrac{-24}{4}\ ; \qquad 1{,}5\ ; \qquad \dfrac{9}{2}\ ; \\ & -\dfrac{35}{7}\ ; \qquad 0\end{aligned}$$
---CORR---
On commence par écrire chaque nombre sous sa forme la plus simple :

$$\dfrac{-24}{4}=-6 \qquad \dfrac{9}{2}=4{,}5 \qquad -\dfrac{35}{7}=-5$$

Un entier relatif est un nombre entier, positif ou négatif. On obtient :

$${\color{#4A5D7A}\dfrac{-24}{4}=-6\ ;\qquad -\dfrac{35}{7}=-5\ ;\qquad 0}$$

Les nombres $1{,}5$ et $\dfrac{9}{2}=4{,}5$ sont décimaux mais ne sont pas entiers : ils appartiennent à $\mathbb{D}$ mais pas à $\mathbb{Z}$.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Traduire chacune des situations par un intervalle.

**a.** $x$ est un réel tel que $-5 < x\leqslant 2$.

**b.** $x$ est un réel inférieur ou égal à $4$.
---CORR---
**a.** La borne $-5$ n'est pas atteinte (inégalité stricte) : crochet ouvert. La borne $2$ est atteinte (inégalité large) : crochet fermé.

$$x\in{\color{#4A5D7A}\left]-5\,;\,2\right]}$$

**b.** « Inférieur ou égal à $4$ » se traduit par $x\leqslant 4$. Il n'y a pas de borne inférieure, et l'infini n'étant jamais atteint, le crochet de gauche est toujours ouvert.

$$x\in{\color{#4A5D7A}\left]-\infty\,;\,4\right]}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
On donne l'intervalle $J=\left[-1\,;\,+\infty\right[$.

**a.** Traduire l'appartenance $x\in J$ par une inégalité.

**b.** Les nombres $-1$ et $-1{,}2$ appartiennent-ils à $J$ ?
---CORR---
**a.** Le crochet de gauche est fermé, donc la borne $-1$ fait partie de l'intervalle :

$$x\in J \iff {\color{#4A5D7A}x\geqslant -1}$$

**b.** $-1\geqslant -1$ est vraie, donc ${\color{#4A5D7A}-1\in J}$.

$-1{,}2\geqslant -1$ est fausse, donc ${\color{#4A5D7A}-1{,}2\notin J}$.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Calculer et donner le résultat sous forme d'une fraction irréductible :

$$\dfrac{2}{3}-\dfrac{7}{9}$$
---CORR---
On cherche un dénominateur commun à $3$ et $9$ : c'est $9$.

$$\begin{aligned}\dfrac{2}{3}-\dfrac{7}{9} &= \dfrac{2{\color{#4A5D7A}\boldsymbol{\times 3}}}{3{\color{#4A5D7A}\boldsymbol{\times 3}}}-\dfrac{7}{9} \\ &= \dfrac{6}{9}-\dfrac{7}{9} \\ &= \dfrac{6-7}{9} \\ &= {\color{#4A5D7A}-\dfrac{1}{9}}\end{aligned}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
On considère $A=\dfrac{2}{3-\dfrac{3}{4}}$. $A$ est égal à :

<div class="qcm-choix">
<span><strong>A.</strong> $\dfrac{8}{9}$</span>
<span><strong>B.</strong> $\dfrac{9}{8}$</span>
<span><strong>C.</strong> $\dfrac{9}{4}$</span>
<span><strong>D.</strong> $\dfrac{2}{9}$</span>
</div>
---CORR---
On calcule d'abord le dénominateur (en orange) en réduisant au même dénominateur, puis on divise par une fraction en multipliant par son inverse. Tout se fait dans le même calcul :

$$\begin{aligned}
A &= \dfrac{2}{\textcolor{#D36740}{3-\dfrac{3}{4}}} \\
&= \dfrac{2}{\textcolor{#D36740}{\dfrac{12}{4}-\dfrac{3}{4}}} \\
&= \dfrac{2}{\textcolor{#D36740}{\dfrac{9}{4}}} \\
&= 2\times\dfrac{4}{9} \\
&= \textcolor{#4A5D7A}{\dfrac{8}{9}}
\end{aligned}$$

<span class="rep">Réponse : A</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
Une durée de $2{,}25$ heures correspond à :

<div class="qcm-choix">
<span><strong>A.</strong> $225$ minutes</span>
<span><strong>B.</strong> $135$ minutes</span>
<span><strong>C.</strong> $125$ minutes</span>
<span><strong>D.</strong> $145$ minutes</span>
</div>
---CORR---
Une heure vaut $60$ minutes. Pour convertir des heures en minutes, on multiplie donc par $60$ :

$$\begin{aligned}2{,}25\times 60 &= 2\times 60+0{,}25\times 60 \\ &= 120+15 \\ &= {\color{#4A5D7A}135}\ \text{minutes}\end{aligned}$$

<span class="rep">Réponse : B</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}
