---
title: "Semaine 1 - Fractions et calcul numérique"
layout: "automatismes-2nde"
auto_number: 1
weight: 1
---

{{< auto2-seance type="classique" >}}

{{< auto2-exo numero="01" >}}
Calculer et donner le résultat sous forme d'une fraction irréductible :

$$\dfrac{5}{6}-\dfrac{3}{8}$$
---CORR---
On cherche un dénominateur commun à $6$ et $8$ : c'est $24$.

$$\begin{aligned}\dfrac{5}{6}-\dfrac{3}{8} &= \dfrac{5{\color{#4A5D7A}\boldsymbol{\times 4}}}{6{\color{#4A5D7A}\boldsymbol{\times 4}}}-\dfrac{3{\color{#4A5D7A}\boldsymbol{\times 3}}}{8{\color{#4A5D7A}\boldsymbol{\times 3}}} \\ &= \dfrac{20}{24}-\dfrac{9}{24} \\ &= \dfrac{20-9}{24} \\ &= {\color{#4A5D7A}\dfrac{11}{24}}\end{aligned}$$

$11$ est premier et ne divise pas $24$ : la fraction est bien irréductible.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Calculer et donner le résultat sous forme d'une fraction irréductible :

$$\dfrac{-14}{15}\times\dfrac{25}{21}$$
---CORR---
Le produit d'un nombre négatif par un nombre positif est négatif. On décompose numérateur et dénominateur en facteurs, puis on simplifie :

$$\begin{aligned}
\dfrac{-14}{15}\times\dfrac{25}{21} &= -\dfrac{14\times 25}{15\times 21} \\
&= -\dfrac{2\times \cancel{7}\times 5\times \cancel{5}}{3\times \cancel{5}\times 3\times \cancel{7}} \\
&= -\dfrac{2\times 5}{3\times 3} \\
&= {\color{#4A5D7A}-\dfrac{10}{9}}
\end{aligned}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Calculer :

$$A=-3\times\Bigl((-2)^3+5\times(-2)\Bigr)$$
---CORR---
On calcule d'abord ce qui est entre parenthèses, en respectant les priorités (la puissance avant la multiplication). On garde tout dans le même calcul, en repérant en couleur la puissance et le produit :

$$\begin{aligned}
A &= -3\times\Bigl(\textcolor{#D36740}{(-2)^3}+\textcolor{#5E9B4B}{5\times(-2)}\Bigr) \\
&= -3\times\Bigl(\textcolor{#D36740}{(-2)\times(-2)\times(-2)}+\textcolor{#5E9B4B}{5\times(-2)}\Bigr) \\
&= -3\times\bigl(\textcolor{#D36740}{-8}+(\textcolor{#5E9B4B}{-10})\bigr) \\
&= -3\times(-18) \\
&= \textcolor{#4A5D7A}{54}
\end{aligned}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Dans une classe de $30$ élèves, $\dfrac{2}{5}$ des élèves sont des filles.

Parmi les garçons, $\dfrac{1}{3}$ étudient l'allemand.

Combien de garçons étudient l'allemand ?
---CORR---
Le nombre de garçons est l'effectif total moins le nombre de filles, qui représentent $\dfrac{2}{5}$ des $30$ élèves. On prend ensuite $\dfrac{1}{3}$ de ces garçons. Tout tient dans un seul calcul, le nombre de filles est repéré en orange :

$$\begin{aligned}
N &= \dfrac{1}{3}\times\left(30-\textcolor{#D36740}{\dfrac{2}{5}\times 30}\right) \\
&= \dfrac{1}{3}\times\left(30-\textcolor{#D36740}{\dfrac{2\times 30}{5}}\right) \\
&= \dfrac{1}{3}\times\left(30-\textcolor{#D36740}{\dfrac{60}{5}}\right) \\
&= \dfrac{1}{3}\times(30-\textcolor{#D36740}{12}) \\
&= \dfrac{1}{3}\times 18 \\
&= \textcolor{#4A5D7A}{6}
\end{aligned}$$

Il y a $12$ filles, donc $18$ garçons, dont $\textcolor{#4A5D7A}{6}$ étudient l'allemand.
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
On considère $A=\dfrac{43}{1\,000}+\dfrac{351}{100}$. On a :

<div class="qcm-choix">
<span><strong>A.</strong> $A=3{,}553$</span>
<span><strong>B.</strong> $A=3{,}943$</span>
<span><strong>C.</strong> $A=0{,}039\,4$</span>
<span><strong>D.</strong> $A=0{,}394$</span>
</div>
---CORR---
On écrit chaque fraction sous forme décimale. Diviser par $1\,000$ décale la virgule de trois rangs, diviser par $100$ la décale de deux rangs :

$$\begin{aligned}
A &= \textcolor{#D36740}{\dfrac{43}{1\,000}}+\textcolor{#5E9B4B}{\dfrac{351}{100}} \\
&= \textcolor{#D36740}{0{,}043}+\textcolor{#5E9B4B}{3{,}51} \\
&= \textcolor{#4A5D7A}{3{,}553}
\end{aligned}$$

<span class="rep">Réponse : A</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
Dans un lycée, il y a $750$ élèves inscrits. $24\,\%$ d'entre eux sont demi-pensionnaires.

Le nombre de demi-pensionnaires est :

<div class="qcm-choix">
<span><strong>A.</strong> $18$</span>
<span><strong>B.</strong> $1\,800$</span>
<span><strong>C.</strong> $312{,}5$</span>
<span><strong>D.</strong> $180$</span>
</div>
---CORR---
Prendre $24\,\%$ d'une quantité, c'est la multiplier par $\dfrac{24}{100}=0{,}24$ :

$$\begin{aligned}
\dfrac{24}{100}\times 750 &= \dfrac{24\times 750}{100} \\
&= \dfrac{18\,000}{100} \\
&= {\color{#4A5D7A}180}
\end{aligned}$$

<span class="rep">Réponse : D</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}

{{< auto2-seance type="devoir" >}}

{{< auto2-exo numero="01" >}}
Calculer et donner le résultat sous forme d'une fraction irréductible :

$$\dfrac{7}{10}-\dfrac{2}{15}$$
---CORR---
On cherche un dénominateur commun à $10$ et $15$ : c'est $30$.

$$\begin{aligned}\dfrac{7}{10}-\dfrac{2}{15} &= \dfrac{7{\color{#4A5D7A}\boldsymbol{\times 3}}}{10{\color{#4A5D7A}\boldsymbol{\times 3}}}-\dfrac{2{\color{#4A5D7A}\boldsymbol{\times 2}}}{15{\color{#4A5D7A}\boldsymbol{\times 2}}} \\ &= \dfrac{21}{30}-\dfrac{4}{30} \\ &= \dfrac{21-4}{30} \\ &= {\color{#4A5D7A}\dfrac{17}{30}}\end{aligned}$$

$17$ est premier et ne divise pas $30$ : la fraction est bien irréductible.
{{< /auto2-exo >}}

{{< auto2-exo numero="02" >}}
Calculer et donner le résultat sous forme d'une fraction irréductible :

$$\dfrac{-12}{35}\times\dfrac{21}{16}$$
---CORR---
Le produit d'un nombre négatif par un nombre positif est négatif. On décompose numérateur et dénominateur en facteurs, puis on simplifie :

$$\begin{aligned}
\dfrac{-12}{35}\times\dfrac{21}{16} &= -\dfrac{12\times 21}{35\times 16} \\
&= -\dfrac{\cancel{4}\times 3\times 3\times \cancel{7}}{5\times \cancel{7}\times \cancel{4}\times 4} \\
&= -\dfrac{3\times 3}{5\times 4} \\
&= {\color{#4A5D7A}-\dfrac{9}{20}}
\end{aligned}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="03" >}}
Calculer :

$$A=-4\times\Bigl((-3)^2+7\times(-3)\Bigr)$$
---CORR---
On calcule d'abord ce qui est entre parenthèses, en respectant les priorités (la puissance avant la multiplication). On garde tout dans le même calcul, en repérant en couleur la puissance et le produit :

$$\begin{aligned}
A &= -4\times\Bigl(\textcolor{#D36740}{(-3)^2}+\textcolor{#5E9B4B}{7\times(-3)}\Bigr) \\
&= -4\times\Bigl(\textcolor{#D36740}{(-3)\times(-3)}+\textcolor{#5E9B4B}{7\times(-3)}\Bigr) \\
&= -4\times\bigl(\textcolor{#D36740}{9}+(\textcolor{#5E9B4B}{-21})\bigr) \\
&= -4\times(-12) \\
&= \textcolor{#4A5D7A}{48}
\end{aligned}$$
{{< /auto2-exo >}}

{{< auto2-exo numero="04" >}}
Dans une classe de $28$ élèves, $\dfrac{3}{7}$ des élèves sont des filles.

Parmi les garçons, $\dfrac{1}{4}$ étudient l'allemand.

Combien de garçons étudient l'allemand ?
---CORR---
Le nombre de garçons est l'effectif total moins le nombre de filles, qui représentent $\dfrac{3}{7}$ des $28$ élèves. On prend ensuite $\dfrac{1}{4}$ de ces garçons. Tout tient dans un seul calcul, le nombre de filles est repéré en orange :

$$\begin{aligned}
N &= \dfrac{1}{4}\times\left(28-\textcolor{#D36740}{\dfrac{3}{7}\times 28}\right) \\
&= \dfrac{1}{4}\times\left(28-\textcolor{#D36740}{\dfrac{3\times 28}{7}}\right) \\
&= \dfrac{1}{4}\times\left(28-\textcolor{#D36740}{\dfrac{84}{7}}\right) \\
&= \dfrac{1}{4}\times(28-\textcolor{#D36740}{12}) \\
&= \dfrac{1}{4}\times 16 \\
&= \textcolor{#4A5D7A}{4}
\end{aligned}$$

Il y a $12$ filles, donc $16$ garçons, dont $\textcolor{#4A5D7A}{4}$ étudient l'allemand.
{{< /auto2-exo >}}

{{< auto2-exo numero="05" >}}
On considère $A=\dfrac{57}{1\,000}+\dfrac{264}{100}$. On a :

<div class="qcm-choix">
<span><strong>A.</strong> $A=3{,}21$</span>
<span><strong>B.</strong> $A=2{,}697$</span>
<span><strong>C.</strong> $A=0{,}269\,7$</span>
<span><strong>D.</strong> $A=2{,}645\,7$</span>
</div>
---CORR---
On écrit chaque fraction sous forme décimale. Diviser par $1\,000$ décale la virgule de trois rangs, diviser par $100$ la décale de deux rangs :

$$\begin{aligned}
A &= \textcolor{#D36740}{\dfrac{57}{1\,000}}+\textcolor{#5E9B4B}{\dfrac{264}{100}} \\
&= \textcolor{#D36740}{0{,}057}+\textcolor{#5E9B4B}{2{,}64} \\
&= \textcolor{#4A5D7A}{2{,}697}
\end{aligned}$$

<span class="rep">Réponse : B</span>
{{< /auto2-exo >}}

{{< auto2-exo numero="06" >}}
Dans un lycée, il y a $840$ élèves inscrits. $35\,\%$ d'entre eux sont externes.

Le nombre d'externes est :

<div class="qcm-choix">
<span><strong>A.</strong> $24$</span>
<span><strong>B.</strong> $2\,940$</span>
<span><strong>C.</strong> $294$</span>
<span><strong>D.</strong> $240$</span>
</div>
---CORR---
Prendre $35\,\%$ d'une quantité, c'est la multiplier par $\dfrac{35}{100}=0{,}35$ :

$$\begin{aligned}
\dfrac{35}{100}\times 840 &= \dfrac{35\times 840}{100} \\
&= \dfrac{29\,400}{100} \\
&= {\color{#4A5D7A}294}
\end{aligned}$$

<span class="rep">Réponse : C</span>
{{< /auto2-exo >}}

{{< /auto2-seance >}}
