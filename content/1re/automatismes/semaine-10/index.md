---
title: "Semaine 10 — Conversions, variations et fonctions"
layout: "automatismes-1re"
level: "1re"
auto_number: 10
weight: 10
---

<div class="auto1-open" data-mode="seance">

{{< auto1-exo numero="01" >}}
Convertir $2{,}4$ heures en minutes.
---CORR---

$2{,}4\text{ h} =2 \text{ h} + 0{,}4 \text{ h}$, soit :

$$\begin{aligned}
2\text{ h} + \dfrac{2}{5} \text{ h} &= 120 \text{ min} + 24\text{ min} \\
&= 144 \text{ min}
\end{aligned}$$

Ainsi, $2{,}4$ heures correspond à $144$ minutes.
{{< /auto1-exo >}}

{{< qcm correct="1" type="auto" >}}
---Q---
Voici la représentation graphique d'une fonction $f$ définie sur $[-6\ ;\ 4]$.

<img src="graphe_f04-1_1.svg" alt="Graphique" style="display:block;margin:1rem auto;max-width:360px">
Une seule affirmation est correcte :

- La somme des solutions de l'équation $f(x)=0$ est égale à $-20$.
- Soit $k\in[-1\ ;\ 0]$. L'équation $f(x)=k$ admet exactement trois solutions.
- Soit $k\in\mathbb{R}$. Il n'existe que deux valeurs de $k$ pour lesquelles l'équation $f(x)=k$ ait exactement trois solutions.
- Soit $k\in]1\ ;\ 2[$. L'équation $f(x)=k$ admet exactement trois solutions.

---CORR---
$\bullet$ Soit $k\in[-1\ ;\ 0]$. 

 L'équation $f(x)=k$ admet exactement trois solutions.

 Cette affirmation est correcte : 

Si $k\in[-1\ ;\ 0]$ la droite d'équation $y=k$ coupe bien trois fois la courbe.

$\bullet$ La somme des solutions de l'équation $f(x)=0$ est égale à $-20$.

 Cette affirmation est fausse : 

L'équation $f(x)=0$ a trois solutions : $-5$, $0$ et $4$.

 La somme de ces solutions est $-5+0+4= -1$.

$\bullet$ Soit $k\in\mathbb{R}$. 

 Il n'existe que deux valeurs de $k$ pour lesquelles l'équation $f(x)=k$ ait exactement trois solutions.

 Cette affirmation est fausse : 

Pour toutes les valeurs de $k$ comprises entre $-1$ et $0$, l'équation $f(x)=k$ admet exactement trois solutions.

$\bullet$ Soit $k\in]1\ ;\ 2[$. 

 L'équation $f(x)=k$ admet exactement trois solutions.

 Cette affirmation est fausse : 

Si $k\in]1\ ;\ 2&#91$, la droite d'équation $y=k$ coupe bien deux fois la courbe.

La bonne réponse est la réponse <span class="rep">B</span>.
{{< /qcm >}}

{{< auto1-exo numero="03" >}}
Voici quatre planètes et leur masse :

<table style="border-collapse: collapse; text-align: center; margin: 1rem auto;">
<thead><tr><th style="border: 1px solid #B85C5C; padding: 8px;">Planètes</th><th style="border: 1px solid #B85C5C; padding: 8px;">Masses</th></tr></thead>
<tbody>
<tr><td style="border: 1px solid #B85C5C; padding: 8px;">Planète 1</td><td style="border: 1px solid #B85C5C; padding: 8px;">36,19 × 10<sup>22</sup> kg</td></tr>
<tr><td style="border: 1px solid #B85C5C; padding: 8px;">Planète 2</td><td style="border: 1px solid #B85C5C; padding: 8px;">51,59 × 10<sup>20</sup> kg</td></tr>
<tr><td style="border: 1px solid #B85C5C; padding: 8px;">Planète 3</td><td style="border: 1px solid #B85C5C; padding: 8px;">655,46 × 10<sup>24</sup> kg</td></tr>
<tr><td style="border: 1px solid #B85C5C; padding: 8px;">Planète 4</td><td style="border: 1px solid #B85C5C; padding: 8px;">18,98 × 10<sup>25</sup> kg</td></tr>
</tbody>
</table>

Quelle planète a la masse la plus importante ?
---CORR---
On écrit les masses en écriture scientifique pour les comparer :

<div class="corr-colonnes">
<div>

Planète 1 :

$$\begin{aligned}
36{,}19\times 10^{22} &= 3{,}619\times 10^{1}\times 10^{22} \\
&= 3{,}619\times 10^{23}\ \text{kg}
\end{aligned}$$

</div>
<div>

Planète 2 :

$$\begin{aligned}
51{,}59\times 10^{20} &= 5{,}159\times 10^{1}\times 10^{20} \\
&= 5{,}159\times 10^{21}\ \text{kg}
\end{aligned}$$

</div>
<div>

Planète 3 :

$$\begin{aligned}
655{,}46\times 10^{24} &= 6{,}554\ 6\times 10^{2}\times 10^{24} \\
&= 6{,}554\ 6\times 10^{26}\ \text{kg}
\end{aligned}$$

</div>
<div>

Planète 4 :

$$\begin{aligned}
18{,}98\times 10^{25} &= 1{,}898\times 10^{1}\times 10^{25} \\
&= 1{,}898\times 10^{26}\ \text{kg}
\end{aligned}$$

</div>
</div>

On a donc : $6{,}554\ 6\times 10^{26}$ $>$ $1{,}898\times 10^{26}$ $>$ $3{,}619\times 10^{23}$ $>$ $5{,}159\times 10^{21}$

Donc il s'agit de la **Planète 3** qui a la masse la plus importante.
{{< /auto1-exo >}}

{{< auto1-exo numero="04" >}}
Donner un ordre de grandeur de $15+10^{-22}$.
---CORR---
$10^{-22}$ est très petit devant $15$.

En effet :

$$\begin{aligned}
10^{-22} &= \dfrac{1}{10^{22}} \\
&= \underbrace{0,0\ldots 0}_{22 \text{ zéros}}1
\end{aligned}$$

On en déduit que $15+10^{-22}$ est environ égal à $15$.
{{< /auto1-exo >}}

{{< auto1-exo numero="05" >}}
Un prix augmente de $300\ $%.

Quel pourcentage de baisse faut-il appliquer pour retrouver le prix initial ?
---CORR---
Le coefficient multiplicateur associé à une augmentation de $300\ $% est $1+3=4$.

Comme $4\times 0{,}25=1$, il faut donc multiplier par $0{,}25$ (coefficient multiplicateur réciproque) pour revenir au prix initial.

Un coefficient multiplicateur de $0{,}25$ correspond à un taux d'évolution de $-75\ $%.

On en déduit qu'il faut une baisse de $75\ $%.
{{< /auto1-exo >}}

{{< auto1-exo numero="06" >}}
Un prix a doublé.

De quel pourcentage a-t-il augmenté ?
---CORR---
Si un prix a doublé, cela signifie que le coefficient multiplicateur est $CM = 2$.

Le taux d'évolution $T$ vérifie :

$$\begin{aligned}
T &= CM - 1 \\
&= 2 - 1 \\
&= 1 \\
&= 100\,\%
\end{aligned}$$

Le prix a donc augmenté de $100\ $%.
{{< /auto1-exo >}}

</div>

<div class="auto1-open" data-mode="devoir">

{{< auto1-exo numero="01" >}}
Convertir $0{,}25$ heure en minutes.
---CORR---

$$\begin{aligned}
0{,}25\text{ h} &= \dfrac{1}{4} \text{ h} \\
&= 15 \text{ min}
\end{aligned}$$

Ainsi, $0{,}25$ heure correspond à $\boldsymbol{15}$ minutes.
{{< /auto1-exo >}}

{{< qcm correct="3" type="auto" >}}
---Q---
Voici la représentation graphique d'une fonction $f$ définie sur $[-3\ ;\ 7]$.

<img src="graphe_f04-1_1_devoir.svg" alt="Graphique" style="display:block;margin:1rem auto;max-width:360px">

Une seule affirmation est correcte :

- La somme des solutions de l'équation $f(x)=3$ est égale à $0$.
- Soit $k\in\mathbb{R}$. L'équation $f(x)=k$ a au plus $4$ solutions.
- Soit $k\in]0\ ;\ 1[$. L'équation $f(x)=k$ admet exactement trois solutions.
- Le produit des solutions de l'équation $f(x)=1$ est égal à $15$.

---CORR---
$\bullet$ Le produit des solutions de l'équation $f(x)=1$ est égal à $15$.<br>
Cette affirmation est correcte : <br>
L'équation $f(x)=1$ a deux solutions : $3$ et $5$.<br>
Le produit de ces solutions est $3\times 5= 15$.<br>
$\bullet$ Soit $k\in\mathbb{R}$. <br>
L'équation $f(x)=k$ a au plus $4$ solutions.<br>
Cette affirmation est fausse : <br>
Une droite horizontale coupe au plus trois fois la courbe, donc le nombre maximal de solutions est $3$.<br>
$\bullet$ La somme des solutions de l'équation $f(x)=3$ est égale à $0$.<br>
Cette affirmation est fausse : <br>
L'équation $f(x)=3$ a trois solutions : $-2$, $0$ et $7$.<br>
La somme de ces solutions est $-2+ 0+7= 5$.<br>
$\bullet$ Soit $k\in]0\,;\,1[$. <br>
L'équation $f(x)=k$ admet exactement trois solutions.<br>
Cette affirmation est fausse : <br>
Si $k\in]0\,;\,1[$,  la droite d'équation $y=k$ coupe bien deux fois la courbe.

La bonne réponse est la réponse <span class="rep">D</span>.
{{< /qcm >}}

{{< auto1-exo numero="03" >}}
Voici quatre cellules et leur taille :

<table style="border-collapse: collapse; text-align: center; margin: 1rem auto;">
<thead><tr><th style="border: 1px solid #B85C5C; padding: 8px;">Cellules</th><th style="border: 1px solid #B85C5C; padding: 8px;">Tailles</th></tr></thead>
<tbody>
<tr><td style="border: 1px solid #B85C5C; padding: 8px;">Cellule 1</td><td style="border: 1px solid #B85C5C; padding: 8px;">31,96 × 10<sup>-6</sup> mm</td></tr>
<tr><td style="border: 1px solid #B85C5C; padding: 8px;">Cellule 2</td><td style="border: 1px solid #B85C5C; padding: 8px;">367 540 × 10<sup>-10</sup> mm</td></tr>
<tr><td style="border: 1px solid #B85C5C; padding: 8px;">Cellule 3</td><td style="border: 1px solid #B85C5C; padding: 8px;">3,17 × 10<sup>-6</sup> mm</td></tr>
<tr><td style="border: 1px solid #B85C5C; padding: 8px;">Cellule 4</td><td style="border: 1px solid #B85C5C; padding: 8px;">44,63 × 10<sup>-10</sup> mm</td></tr>
</tbody>
</table>

Quelle cellule a la plus grande taille ?
---CORR---
On écrit les tailles en écriture scientifique pour les comparer :

<div class="corr-colonnes">
<div>

Cellule 1 :

$$\begin{aligned}
31{,}96\times 10^{-6} &= 3{,}196\times 10^{1}\times 10^{-6} \\
&= 3{,}196\times 10^{-5}\ \text{mm}
\end{aligned}$$

</div>
<div>

Cellule 2 :

$$\begin{aligned}
367\,540\times 10^{-10} &= 3{,}675\,4\times 10^{5}\times 10^{-10} \\
&= 3{,}675\,4\times 10^{-5}\ \text{mm}
\end{aligned}$$

</div>
<div>

Cellule 3 :

$$3{,}17\times 10^{-6}\ \text{mm}$$

</div>
<div>

Cellule 4 :

$$\begin{aligned}
44{,}63\times 10^{-10} &= 4{,}463\times 10^{1}\times 10^{-10} \\
&= 4{,}463\times 10^{-9}\ \text{mm}
\end{aligned}$$

</div>
</div>

On a donc : $3{,}675\,4\times 10^{-5}$ $>$ $3{,}196\times 10^{-5}$ $>$ $3{,}17\times 10^{-6}$ $>$ $4{,}463\times 10^{-9}$

Donc il s'agit de la Cellule 2 qui a la taille la plus importante.
{{< /auto1-exo >}}

{{< auto1-exo numero="04" >}}
Donner un ordre de grandeur de $3+10^{26}$.
---CORR---
$3$ est très petit devant $10^{26}$.<br>
En effet, $10^{26}=1\underbrace{0\ldots 0}_{26 \text{ zéros}}$.<br>
On en déduit que $3+10^{26}$ est environ égal à $\boldsymbol{10^{26}}$.
{{< /auto1-exo >}}

{{< auto1-exo numero="05" >}}
Un prix augmente de $900\ $%.

Quel pourcentage de baisse faut-il appliquer pour retrouver le prix initial ?
---CORR---
Le coefficient multiplicateur associé à une augmentation de $900\,\%$ est $1+9=10$.<br>
Comme $10\times 0{,}1=1$, il faut donc multiplier par $0{,}1$ (coefficient multiplicateur réciproque) pour revenir au prix initial.<br>
Un coefficient multiplicateur de $0{,}1$ correspond à un taux d'évolution de $-90\,\%$.<br>
On en déduit qu'il faut une baisse de $\boldsymbol{90\,\%}$.
{{< /auto1-exo >}}

{{< auto1-exo numero="06" >}}
Un prix a été divisé par $4$.

De quel pourcentage a-t-il diminué ?
---CORR---
Si un prix a été divisé par $4$, le coefficient multiplicateur est $\textcolor{#D36740}{CM=\dfrac{1}{4}}$. Le taux d'évolution $T$ s'en déduit dans le même calcul :

$$\begin{aligned}
T &= \textcolor{#D36740}{CM}-1 \\
&= \textcolor{#D36740}{\dfrac{1}{4}}-1 \\
&= \textcolor{#D36740}{0{,}25}-1 \\
&= -0{,}75 \\
&= -75\,\%
\end{aligned}$$

Le prix a donc diminué de $\boldsymbol{75\,\%}$.
{{< /auto1-exo >}}

</div>
