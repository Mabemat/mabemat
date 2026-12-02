---
title: "Semaine 19 - Distances, milieux et parallélisme"
layout: "automatismes-2nde"
auto_number: 19
weight: 19
---

{{< auto2-seance type="classique" >}}

{{< auto2-exo numero="01" >}}
Dans un repère orthonormé, on donne $A(-3\,;\,2)$ et $B(5\,;\,-4)$.

Déterminer les coordonnées du milieu $I$ de $[AB]$, puis la distance $AB$.
---CORR---
Les coordonnées du milieu sont les moyennes des coordonnées des extrémités :

$$\begin{aligned}
x_I &= \dfrac{x_A+x_B}{2} \\
&= \dfrac{-3+5}{2} \\
&= 1 \\
y_I &= \dfrac{y_A+y_B}{2} \\
&= \dfrac{2+(-4)}{2} \\
&= -1
\end{aligned}$$

$$I\ {\color{#4A5D7A}(1\,;\,-1)}$$

Pour la distance, on applique la formule issue du théorème de Pythagore :

$$\begin{aligned}AB &= \sqrt{(x_B-x_A)^2+(y_B-y_A)^2} \\ &= \sqrt{8^2+(-6)^2} \\ &= \sqrt{64+36} \\ &= \sqrt{100} \\ &= {\color{#4A5D7A}10}\end{aligned}$$

Les carrés effacent les signes : peu importe l'ordre dans lequel on soustrait.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
On donne $A(1\,;\,2)$, $B(4\,;\,8)$, $C(-2\,;\,0)$ et $D(0\,;\,4)$.

Les droites $(AB)$ et $(CD)$ sont-elles parallèles ?
---CORR---
Deux droites sont parallèles lorsque les vecteurs qui les dirigent sont colinéaires. On calcule d'abord ces vecteurs :

$$\begin{aligned}
\overrightarrow{AB}\ (4-1\,;\,8-2) &= (3\,;\,6) \\
\overrightarrow{CD}\ (0-(-2)\,;\,4-0) &= (2\,;\,4)
\end{aligned}$$

On calcule le déterminant :

$$\begin{aligned}
3\times 4-6\times 2 &= 12-12 \\
&= {\color{#4A5D7A}0}
\end{aligned}$$

Le déterminant est nul, donc les vecteurs sont colinéaires : les droites $(AB)$ et $(CD)$ sont ${\color{#4A5D7A}\text{parallèles}}$.
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Le point $I(1\,;\,3)$ est le milieu du segment $[AB]$, avec $A(-2\,;\,5)$.

Déterminer les coordonnées de $B$.
---CORR---
On part de la formule du milieu, on la retourne pour isoler la coordonnée de $B$, puis on remplace par les valeurs, dans le même calcul. Les abscisses sont en orange, les ordonnées en vert :

$$\begin{aligned}
\dfrac{x_A+x_B}{2} &= x_I \\
x_B &= 2\textcolor{#D36740}{x_I}-\textcolor{#D36740}{x_A} \\
&= 2\times\textcolor{#D36740}{1}-(\textcolor{#D36740}{-2}) \\
&= 4 \\[6pt]
\dfrac{y_A+y_B}{2} &= y_I \\
y_B &= 2\textcolor{#5E9B4B}{y_I}-\textcolor{#5E9B4B}{y_A} \\
&= 2\times\textcolor{#5E9B4B}{3}-\textcolor{#5E9B4B}{5} \\
&= 1
\end{aligned}$$

$$B\ \textcolor{#4A5D7A}{(4\,;\,1)}$$

Vérification : le milieu de $[AB]$ a pour abscisse $\dfrac{-2+4}{2}=1$ et pour ordonnée $\dfrac{5+1}{2}=3$.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Écrire sans racine carrée au dénominateur :

$$\dfrac{8}{\sqrt{2}}$$
---CORR---
On multiplie numérateur et dénominateur par $\sqrt{2}$ :

$$\begin{aligned}
\dfrac{8\times\sqrt{2}}{\sqrt{2}\times\sqrt{2}} &= \dfrac{8\sqrt{2}}{2} \\
&= {\color{#4A5D7A}4\sqrt{2}}
\end{aligned}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
Le prix d'une maison est $148\,000$ €. Le vendeur propose une remise de $500$ €.

Le pourcentage de remise le plus proche est :

<div class="qcm-choix">
<span><strong>A.</strong> $3\,\%$</span>
<span><strong>B.</strong> $0{,}3\,\%$</span>
<span><strong>C.</strong> $0{,}03\,\%$</span>
<span><strong>D.</strong> $30\,\%$</span>
</div>
---CORR---
Le taux de remise est le quotient de la remise par le prix de départ. On simplifie par $500$ :

$$\begin{aligned}
t &= \dfrac{500}{148\,000} \\
&= \dfrac{1}{296} \\
&\approx 0{,}003\,4
\end{aligned}$$

Un taux de $0{,}003\,4$ correspond à ${\color{#4A5D7A}0{,}34\,\%}$, soit environ $0{,}3\,\%$.

On pouvait le voir sans calcul précis : $1\,\%$ de $148\,000$ vaut déjà $1\,480$ €, bien plus que $500$ €. La remise est donc nettement inférieure à $1\,\%$.

<span class="rep">Réponse : B</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
On lance un dé équilibré à six faces.

La probabilité d'obtenir un nombre pair est :

<div class="qcm-choix">
<span><strong>A.</strong> $\dfrac{1}{6}$</span>
<span><strong>B.</strong> $\dfrac{1}{3}$</span>
<span><strong>C.</strong> $\dfrac{1}{2}$</span>
<span><strong>D.</strong> $\dfrac{2}{3}$</span>
</div>
---CORR---
Le dé est équilibré : les $6$ issues sont équiprobables.

Les nombres pairs de $1$ à $6$ sont $2$, $4$ et $6$ : il y a $3$ cas favorables.

$$\begin{aligned}
P &= \dfrac{3}{6} \\
&= {\color{#4A5D7A}\dfrac{1}{2}}
\end{aligned}$$

<span class="rep">Réponse : C</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}

{{< auto2-seance type="devoir" >}}

{{< auto2-exo numero="01" >}}
Dans un repère orthonormé, on donne $A(-6\,;\,-3)$ et $B(6\,;\,13)$.

Déterminer les coordonnées du milieu $I$ de $[AB]$, puis la distance $AB$.
---CORR---
Les coordonnées du milieu sont les moyennes des coordonnées des extrémités :

$$\begin{aligned}
x_I &= \dfrac{x_A+x_B}{2} \\
&= \dfrac{-6+6}{2} \\
&= 0 \\
y_I &= \dfrac{y_A+y_B}{2} \\
&= \dfrac{-3+13}{2} \\
&= 5
\end{aligned}$$

$$I\ {\color{#4A5D7A}(0\,;\,5)}$$

Pour la distance, on applique la formule issue du théorème de Pythagore :

$$\begin{aligned}AB &= \sqrt{(x_B-x_A)^2+(y_B-y_A)^2} \\ &= \sqrt{12^2+16^2} \\ &= \sqrt{144+256} \\ &= \sqrt{400} \\ &= {\color{#4A5D7A}20}\end{aligned}$$

Les carrés effacent les signes : peu importe l'ordre dans lequel on soustrait.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
On donne $A(0\,;\,1)$, $B(4\,;\,7)$, $C(-2\,;\,0)$ et $D(4\,;\,9)$.

Les droites $(AB)$ et $(CD)$ sont-elles parallèles ?
---CORR---
Deux droites sont parallèles lorsque les vecteurs qui les dirigent sont colinéaires. On calcule d'abord ces vecteurs :

$$\begin{aligned}
\overrightarrow{AB}\ (4-0\,;\,7-1) &= (4\,;\,6) \\
\overrightarrow{CD}\ (4-(-2)\,;\,9-0) &= (6\,;\,9)
\end{aligned}$$

On calcule le déterminant :

$$\begin{aligned}
4\times 9-6\times 6 &= 36-36 \\
&= {\color{#4A5D7A}0}
\end{aligned}$$

Le déterminant est nul, donc les vecteurs sont colinéaires : les droites $(AB)$ et $(CD)$ sont ${\color{#4A5D7A}\text{parallèles}}$.
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Le point $I(-2\,;\,1)$ est le milieu du segment $[AB]$, avec $A(3\,;\,-4)$.

Déterminer les coordonnées de $B$.
---CORR---
On part de la formule du milieu, on la retourne pour isoler la coordonnée de $B$, puis on remplace par les valeurs, dans le même calcul. Les abscisses sont en orange, les ordonnées en vert :

$$\begin{aligned}
\dfrac{x_A+x_B}{2} &= x_I \\
x_B &= 2\textcolor{#D36740}{x_I}-\textcolor{#D36740}{x_A} \\
&= 2\times(\textcolor{#D36740}{-2})-\textcolor{#D36740}{3} \\
&= -7 \\[6pt]
\dfrac{y_A+y_B}{2} &= y_I \\
y_B &= 2\textcolor{#5E9B4B}{y_I}-\textcolor{#5E9B4B}{y_A} \\
&= 2\times\textcolor{#5E9B4B}{1}-(\textcolor{#5E9B4B}{-4}) \\
&= 6
\end{aligned}$$

$$B\ \textcolor{#4A5D7A}{(-7\,;\,6)}$$

Vérification : le milieu de $[AB]$ a pour abscisse $\dfrac{3+(-7)}{2}=-2$ et pour ordonnée $\dfrac{-4+6}{2}=1$.
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Écrire sans racine carrée au dénominateur :

$$\dfrac{12}{\sqrt{3}}$$
---CORR---
On multiplie numérateur et dénominateur par $\sqrt{3}$ :

$$\begin{aligned}
\dfrac{12\times\sqrt{3}}{\sqrt{3}\times\sqrt{3}} &= \dfrac{12\sqrt{3}}{3} \\
&= {\color{#4A5D7A}4\sqrt{3}}
\end{aligned}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
Le prix d'un appartement est $96\,000$ €. Le vendeur propose une remise de $300$ €.

Le pourcentage de remise le plus proche est :

<div class="qcm-choix">
<span><strong>A.</strong> $0{,}3\,\%$</span>
<span><strong>B.</strong> $3\,\%$</span>
<span><strong>C.</strong> $0{,}03\,\%$</span>
<span><strong>D.</strong> $30\,\%$</span>
</div>
---CORR---
Le taux de remise est le quotient de la remise par le prix de départ. On simplifie par $300$ :

$$\begin{aligned}
t &= \dfrac{300}{96\,000} \\
&= \dfrac{1}{320} \\
&\approx 0{,}003\,1
\end{aligned}$$

Un taux de $0{,}003\,1$ correspond à ${\color{#4A5D7A}0{,}31\,\%}$, soit environ $0{,}3\,\%$.

On pouvait le voir sans calcul précis : $1\,\%$ de $96\,000$ vaut déjà $960$ €, bien plus que $300$ €. La remise est donc nettement inférieure à $1\,\%$.

<span class="rep">Réponse : A</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
On lance un dé équilibré à six faces.

La probabilité d'obtenir un multiple de $3$ est :

<div class="qcm-choix">
<span><strong>A.</strong> $\dfrac{1}{2}$</span>
<span><strong>B.</strong> $\dfrac{1}{6}$</span>
<span><strong>C.</strong> $\dfrac{2}{3}$</span>
<span><strong>D.</strong> $\dfrac{1}{3}$</span>
</div>
---CORR---
Le dé est équilibré : les $6$ issues sont équiprobables.

Les multiples de $3$ compris entre $1$ et $6$ sont $3$ et $6$ : il y a $2$ cas favorables.

$$\begin{aligned}
P &= \dfrac{2}{6} \\
&= {\color{#4A5D7A}\dfrac{1}{3}}
\end{aligned}$$

La réponse B ne compte que le $3$, en oubliant que $6$ est aussi un multiple de $3$.

<span class="rep">Réponse : D</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}
