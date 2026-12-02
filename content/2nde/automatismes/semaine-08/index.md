---
title: "Semaine 8 - Inéquations et équations quotients"
layout: "automatismes-2nde"
auto_number: 8
weight: 8
---

{{< auto2-seance type="classique" >}}

{{< auto2-exo numero="01" >}}
Résoudre dans $\mathbb{R}$ l'inéquation, et donner l'ensemble des solutions sous forme d'intervalle :

$$-3x+7\leqslant 1$$
---CORR---
On retranche $7$ à chaque membre, ce qui ne change pas le sens de l'inégalité. On divise ensuite chaque membre par $-3$ : diviser par un nombre **négatif** change le sens de l'inégalité (en orange).

$$\begin{aligned}
-3x+7 &\leqslant 1 \\
-3x &\leqslant 1-7 \\
-3x &\leqslant -6 \\
x &\textcolor{#D36740}{\geqslant} \dfrac{-6}{-3} \\
x &\geqslant 2
\end{aligned}$$

$$S=\textcolor{#4A5D7A}{\left[2\,;\,+\infty\right[}$$

Vérification avec $x=3$ : $-3\times 3+7=-2$, et $-2\leqslant 1$ est bien vraie.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Résoudre dans $\mathbb{R}$ l'inéquation, et donner l'ensemble des solutions sous forme d'intervalle :

$$5x-2>8x+7$$
---CORR---
On retranche $8x$ puis on ajoute $2$ à chaque membre. On divise enfin par $-3$, ce qui change le sens de l'inégalité (en orange) :

$$\begin{aligned}
5x-2 &> 8x+7 \\
5x-8x-2 &> 7 \\
-3x-2 &> 7 \\
-3x &> 7+2 \\
-3x &> 9 \\
x &\textcolor{#D36740}{<} \dfrac{9}{-3} \\
x &< -3
\end{aligned}$$

$$S=\textcolor{#4A5D7A}{\left]-\infty\,;\,-3\right[}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Résoudre dans $\mathbb{R}$ l'équation :

$$\dfrac{4x-8}{x+3}=0$$
---CORR---
On commence par chercher la valeur interdite, celle qui annule le dénominateur :

$$\begin{aligned}
x+3 &= 0 \\
x &= -3
\end{aligned}$$

L'équation n'a de sens que pour $x\neq -3$.

Un quotient est nul si et seulement si son numérateur est nul (le dénominateur étant non nul) :

$$\begin{aligned}
4x-8 &= 0 \\
4x &= 8 \\
x &= \dfrac{8}{4} \\
x &= 2
\end{aligned}$$

Comme $2\neq -3$, cette solution est acceptable.

$$S={\color{#4A5D7A}\lbrace 2\rbrace}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Résoudre dans $\mathbb{R}$ l'équation :

$$(4x+1)(x-6)=0$$
---CORR---
Un produit de facteurs est nul si et seulement si l'un au moins de ses facteurs est nul :

$$\begin{alignedat}{2}
4x+1 &= 0 &\qquad\text{ou}\qquad x-6 &= 0 \\
4x &= -1 & x &= 6 \\
x &= -\dfrac{1}{4} & &
\end{alignedat}$$

$$S={\color{#4A5D7A}\left\lbrace -\dfrac{1}{4}\,;\,6\right\rbrace}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
L'ensemble $S$ des solutions de l'équation $(x-5)^2=-4$ est :

<div class="qcm-choix">
<span><strong>A.</strong> $S=\lbrace -2\,;\,2\rbrace$</span>
<span><strong>B.</strong> $S=\lbrace 3\,;\,7\rbrace$</span>
<span><strong>C.</strong> $S=\lbrace 5\rbrace$</span>
<span><strong>D.</strong> $S=\varnothing$</span>
</div>
---CORR---
Le membre de gauche est un carré. Or le carré d'un nombre réel est toujours positif ou nul :

$$(x-5)^2\geqslant 0 \quad\text{pour tout réel }x$$

Il ne peut donc jamais être égal à $-4$, qui est strictement négatif.

$$S={\color{#4A5D7A}\varnothing}$$

Aucun calcul n'est nécessaire : il suffit de reconnaître qu'un carré ne peut pas être négatif.

<span class="rep">Réponse : D</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
Dans un lycée, $180$ élèves étudient l'italien, ce qui représente $15\,\%$ du nombre d'élèves inscrits.

Le nombre d'élèves inscrits dans ce lycée est :

<div class="qcm-choix">
<span><strong>A.</strong> $27$</span>
<span><strong>B.</strong> $1\,200$</span>
<span><strong>C.</strong> $120$</span>
<span><strong>D.</strong> $2\,700$</span>
</div>
---CORR---
On note $N$ le nombre d'élèves inscrits. On traduit l'énoncé par une égalité. On divise chaque membre par $0{,}15$ :

$$\begin{aligned}
\dfrac{15}{100}\times N &= 180 \\
0{,}15\times N &= 180 \\
N &= \dfrac{180}{0{,}15} \\
&= \dfrac{18\,000}{15} \\
&= {\color{#4A5D7A}1\,200}
\end{aligned}$$

Vérification : $15\,\%$ de $1\,200$ vaut $\dfrac{15\times 1\,200}{100}=180$.

La réponse A est le piège : elle correspond à $15\,\%$ **de** $180$, alors qu'ici $180$ est déjà le résultat.

<span class="rep">Réponse : B</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}

{{< auto2-seance type="devoir" >}}

{{< auto2-exo numero="01" >}}
Résoudre dans $\mathbb{R}$ l'inéquation, et donner l'ensemble des solutions sous forme d'intervalle :

$$-4x+3\leqslant -9$$
---CORR---
On retranche $3$ à chaque membre, ce qui ne change pas le sens de l'inégalité. On divise ensuite chaque membre par $-4$ : diviser par un nombre **négatif** change le sens de l'inégalité (en orange).

$$\begin{aligned}
-4x+3 &\leqslant -9 \\
-4x &\leqslant -9-3 \\
-4x &\leqslant -12 \\
x &\textcolor{#D36740}{\geqslant} \dfrac{-12}{-4} \\
x &\geqslant 3
\end{aligned}$$

$$S=\textcolor{#4A5D7A}{\left[3\,;\,+\infty\right[}$$

Vérification avec $x=4$ : $-4\times 4+3=-13$, et $-13\leqslant -9$ est bien vraie.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Résoudre dans $\mathbb{R}$ l'inéquation, et donner l'ensemble des solutions sous forme d'intervalle :

$$6x+5>9x+17$$
---CORR---
On retranche $9x$ puis $5$ à chaque membre. On divise enfin par $-3$, ce qui change le sens de l'inégalité (en orange) :

$$\begin{aligned}
6x+5 &> 9x+17 \\
6x-9x+5 &> 17 \\
-3x+5 &> 17 \\
-3x &> 17-5 \\
-3x &> 12 \\
x &\textcolor{#D36740}{<} \dfrac{12}{-3} \\
x &< -4
\end{aligned}$$

$$S=\textcolor{#4A5D7A}{\left]-\infty\,;\,-4\right[}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Résoudre dans $\mathbb{R}$ l'équation :

$$\dfrac{6x+18}{x-4}=0$$
---CORR---
On commence par chercher la valeur interdite, celle qui annule le dénominateur :

$$\begin{aligned}
x-4 &= 0 \\
x &= 4
\end{aligned}$$

L'équation n'a de sens que pour $x\neq 4$.

Un quotient est nul si et seulement si son numérateur est nul (le dénominateur étant non nul) :

$$\begin{aligned}
6x+18 &= 0 \\
6x &= -18 \\
x &= \dfrac{-18}{6} \\
x &= -3
\end{aligned}$$

Comme $-3\neq 4$, cette solution est acceptable.

$$S={\color{#4A5D7A}\lbrace -3\rbrace}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Résoudre dans $\mathbb{R}$ l'équation :

$$(3x-2)(x+8)=0$$
---CORR---
Un produit de facteurs est nul si et seulement si l'un au moins de ses facteurs est nul :

$$\begin{alignedat}{2}
3x-2 &= 0 &\qquad\text{ou}\qquad x+8 &= 0 \\
3x &= 2 & x &= -8 \\
x &= \dfrac{2}{3} & &
\end{alignedat}$$

$$S={\color{#4A5D7A}\left\lbrace -8\,;\,\dfrac{2}{3}\right\rbrace}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
L'ensemble $S$ des solutions de l'équation $(x+3)^2=-9$ est :

<div class="qcm-choix">
<span><strong>A.</strong> $S=\varnothing$</span>
<span><strong>B.</strong> $S=\lbrace -6\,;\,0\rbrace$</span>
<span><strong>C.</strong> $S=\lbrace -3\rbrace$</span>
<span><strong>D.</strong> $S=\lbrace 3\,;\,-3\rbrace$</span>
</div>
---CORR---
Le membre de gauche est un carré. Or le carré d'un nombre réel est toujours positif ou nul :

$$(x+3)^2\geqslant 0 \quad\text{pour tout réel }x$$

Il ne peut donc jamais être égal à $-9$, qui est strictement négatif.

$$S={\color{#4A5D7A}\varnothing}$$

Aucun calcul n'est nécessaire : il suffit de reconnaître qu'un carré ne peut pas être négatif.

<span class="rep">Réponse : A</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
Dans un lycée, $84$ élèves étudient le russe, ce qui représente $6\,\%$ du nombre d'élèves inscrits.

Le nombre d'élèves inscrits dans ce lycée est :

<div class="qcm-choix">
<span><strong>A.</strong> $5{,}04$</span>
<span><strong>B.</strong> $140$</span>
<span><strong>C.</strong> $1\,400$</span>
<span><strong>D.</strong> $504$</span>
</div>
---CORR---
On note $N$ le nombre d'élèves inscrits. On traduit l'énoncé par une égalité. On divise chaque membre par $0{,}06$ :

$$\begin{aligned}
\dfrac{6}{100}\times N &= 84 \\
0{,}06\times N &= 84 \\
N &= \dfrac{84}{0{,}06} \\
&= \dfrac{8\,400}{6} \\
&= {\color{#4A5D7A}1\,400}
\end{aligned}$$

Vérification : $6\,\%$ de $1\,400$ vaut $\dfrac{6\times 1\,400}{100}=84$.

La réponse A est le piège : elle correspond à $6\,\%$ **de** $84$, alors qu'ici $84$ est déjà le résultat.

<span class="rep">Réponse : C</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}
