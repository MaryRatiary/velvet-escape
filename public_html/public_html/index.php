<?php

/* DEFINIR IDIOMA PADRÃO */

$lang = $_GET['lang'] ?? 'fr';

/* LISTA DE IDIOMAS DISPONÍVEIS */

$available_langs = ['fr', 'en', 'pt'];

if (!in_array($lang, $available_langs)) {
    $lang = 'fr';
}

/* CONFIGURAÇÃO DAS BANDEIRAS */

$flags = [

'fr' => [
    'name' => 'Français',
    'icon' => 'fr.jpg'
],

'en' => [
    'name' => 'English',
    'icon' => 'eua.jpg'
],

'pt' => [
    'name' => 'Português',
    'icon' => 'br.jpg'
]

];


$texts = [

'fr' => [

'title' => 'Bienvenue dans le Monde du Velvet Escapes',

'subtitle' => 'Découvrez une expérience élégante, discrète et inoubliable',

'features' => [

['title'=>'Destinations emblématiques','text'=>'Des lieux exclusifs et raffinés soigneusement sélectionnés.'],
['title'=>'Expériences immersives','text'=>'Vivez pleinement chaque moment dans une atmosphère unique.'],
['title'=>'Rencontres privilégiées','text'=>'Partagez des expériences avec des personnes ouvertes d’esprit.'],
['title'=>'Organisation complète','text'=>'Tout est pensé pour votre confort et votre tranquillité.']

],

'choose_destination' => 'Choisissez votre destination',

'select' => 'Découvrir',

'benefits' => [

['icon'=>'🔒','title'=>'Discrétion totale','text'=>'Votre confidentialité est notre priorité absolue.'],
['icon'=>'🌟','title'=>'Expériences uniques','text'=>'Des moments mémorables dans des destinations exclusives.'],
['icon'=>'🤝','title'=>'Communauté sélectionnée','text'=>'Un environnement respectueux et sécurisé.'],
['icon'=>'❤️','title'=>'Ambiance élégante','text'=>'Un cadre raffiné pour des expériences exceptionnelles.']

],

'testimonials_title' => 'Ils ont déjà vécu l’expérience',

'testimonials' => [

['name'=>'Couple, Paris','text'=>'Une expérience incroyable, parfaitement organisée.','image'=>'ft1.jpg'],
['name'=>'Couple, Lisbonne','text'=>'Une ambiance élégante et des rencontres inoubliables.','image'=>'ft3.jpg'],
['name'=>'Couple, Madrid','text'=>'Service professionnel et discret.','image'=>'ft2.jpg']

],

'partners_title' => 'Nos partenaires'

],

'en' => [

'title' => 'Welcome to Velvet Escapes',

'subtitle' => 'Discover an elegant, discreet and unforgettable experience',

'features' => [

['title'=>'Iconic destinations','text'=>'Carefully selected exclusive locations.'],
['title'=>'Immersive experiences','text'=>'Enjoy every moment in a unique atmosphere.'],
['title'=>'Exclusive encounters','text'=>'Meet open-minded people in a respectful environment.'],
['title'=>'Complete organization','text'=>'Everything is planned for your comfort.']

],

'choose_destination' => 'Choose your destination',

'select' => 'Discover',

'benefits' => [

['icon'=>'🔒','title'=>'Total discretion','text'=>'Your privacy is our highest priority.'],
['icon'=>'🌟','title'=>'Unique experiences','text'=>'Memorable moments in exclusive destinations.'],
['icon'=>'🤝','title'=>'Selected community','text'=>'A respectful and secure environment.'],
['icon'=>'❤️','title'=>'Elegant atmosphere','text'=>'A refined setting for unforgettable experiences.']

],

'testimonials_title' => 'What people say',

'testimonials' => [

['name'=>'Couple, London','text'=>'Amazing experience from start to finish.','image'=>'ft1.jpg'],
['name'=>'Couple, Berlin','text'=>'Fantastic atmosphere and organization.','image'=>'ft3.jpg'],
['name'=>'Couple, Rome','text'=>'We will definitely come back again.','image'=>'ft2.jpg']

],

'partners_title' => 'Our partners'

],

'pt' => [

'title' => 'Bem-vindo ao Mundo do Velvet Escapes',

'subtitle' => 'Descubra uma experiência elegante, discreta e inesquecível',

'features' => [

['title'=>'Destinos exclusivos','text'=>'Locais selecionados com cuidado e sofisticação.'],
['title'=>'Experiências imersivas','text'=>'Viva momentos únicos em ambientes especiais.'],
['title'=>'Encontros especiais','text'=>'Conheça pessoas com os mesmos interesses.'],
['title'=>'Organização completa','text'=>'Tudo preparado para sua tranquilidade.']

],

'choose_destination' => 'Escolha seu destino',

'select' => 'Descobrir',

'benefits' => [

['icon'=>'🔒','title'=>'Discrição total','text'=>'Sua privacidade é nossa prioridade.'],
['icon'=>'🌟','title'=>'Experiências únicas','text'=>'Momentos inesquecíveis em destinos exclusivos.'],
['icon'=>'🤝','title'=>'Comunidade selecionada','text'=>'Ambiente seguro e respeitoso.'],
['icon'=>'❤️','title'=>'Ambiente elegante','text'=>'Um espaço sofisticado e acolhedor.']

],

'testimonials_title' => 'Depoimentos',

'testimonials' => [

['name'=>'Casal, São Paulo','text'=>'Experiência incrível e muito bem organizada.','image'=>'ft1.jpg'],
['name'=>'Casal, Lisboa','text'=>'Ambiente seguro e elegante.','image'=>'ft3.jpg'],
['name'=>'Casal, Barcelona','text'=>'Voltaremos com certeza.','image'=>'ft2.jpg']

],

'partners_title' => 'Sites parceiros'

]

];

$t = $texts[$lang];

?>

<!DOCTYPE html>
<html lang="<?php echo $lang; ?>">

<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title><?php echo $t['title']; ?></title>

<link rel="stylesheet" href="style.css">

</head>

<body>

<!-- IDIOMA COM BANDEIRAS -->

<div class="language">

<?php foreach ($flags as $code => $flag) { ?>

<a href="?lang=<?php echo $code; ?>">

<img
src="<?php echo $flag['icon']; ?>"
alt="<?php echo $flag['name']; ?>"
title="<?php echo $flag['name']; ?>">

</a>

<?php } ?>

</div>

<!-- HERO VIDEO -->

<section class="hero">

<video class="video-bg" autoplay muted loop playsinline>

<source src="cap.mp4" type="video/mp4">

</video>

<div class="overlay">

<h1><?php echo $t['title']; ?></h1>
<p><?php echo $t['subtitle']; ?></p>

</div>

</section>

<!-- 4 COLUNAS -->

<section class="features">

<?php foreach($t['features'] as $f){ ?>

<div class="feature">

<h3><?php echo $f['title']; ?></h3>

<p><?php echo $f['text']; ?></p>

</div>

<?php } ?>

</section>

<!-- DESTINOS -->

<section class="services-gallery">

<h2><?php echo $t['choose_destination']; ?></h2>

<div class="services-grid">

<div class="service-card">
<img src="cap1.jpg">
<div class="service-overlay">
<h3>Cap-d'Agde - France</h3>
<a href="#" class="btn"><?php echo $t['select']; ?></a>
</div>
</div>

<div class="service-card">
<img src="bc.jpg">
<div class="service-overlay">
<h3>Balneario Camboriú - Brazil</h3>
<a href="#" class="btn"><?php echo $t['select']; ?></a>
</div>
</div>

<div class="service-card">
<img src="vp1.jpg">
<div class="service-overlay">
<h3>Villamor Prime - Brazil</h3>
<a href="#" class="btn"><?php echo $t['select']; ?></a>
</div>
</div>

</div>

</section>

<!-- BENEFITS -->

<section class="benefits">

<div class="benefits-grid">

<?php foreach($t['benefits'] as $b){ ?>

<div class="benefit-card">

<div class="benefit-icon">

<?php echo $b['icon']; ?>

</div>

<h3><?php echo $b['title']; ?></h3>

<p><?php echo $b['text']; ?></p>

</div>

<?php } ?>

</div>

</section>

<!-- TESTIMONIALS -->

<section class="testimonials">

<h2><?php echo $t['testimonials_title']; ?></h2>

<div class="testimonials-grid">

<?php foreach($t['testimonials'] as $item){ ?>

<div class="testimonial-card">

<img src="<?php echo $item['image']; ?>">

<div class="testimonial-content">

<p><?php echo $item['text']; ?></p>

<span><?php echo $item['name']; ?></span>

</div>

</div>

<?php } ?>

</div>

</section>

<!-- PARTNERS -->

<section class="partners">

<h2><?php echo $t['partners_title']; ?></h2>

<div class="partners-grid">

<a href="https://www.villamorpousada.com.br/site/" class="partner-card">
<img src="vl2.jpg">
</a>

<a href="https://www.svakom.com/" class="partner-card">
<img src="svakom.jpg">
</a>

<a href="https://libertyclub.com.br/" class="partner-card">
<img src="lc1.jpg">
</a>

</div>

</section>
    

<footer class="footer">

<div class="footer-container">

<div class="footer-company">

<h3>

Velvet Escapes

</h3>

<p>

<?php

if($lang == 'fr'){
echo "Une expérience élégante, discrète et inoubliable.";
}
elseif($lang == 'en'){
echo "An elegant, discreet and unforgettable experience.";
}
else{
echo "Uma experiência elegante, discreta e inesquecível.";
}

?>

</p>

</div>

<div class="footer-contact">

<h4>

<?php

if($lang == 'fr') echo "Contact";
elseif($lang == 'en') echo "Contact";
else echo "Contato";

?>

</h4>

<p>

📧 hello@velvet-escapes.com

</p>

<p>

📞 +33 61 3809238

</p>

<p>



💬 WhatsApp: +33 61 3809238

</a>

</p>

</div>

<div class="footer-social">

<h4>

<?php

if($lang == 'fr') echo "";
elseif($lang == 'en') echo "";
else echo "";

?>

</h4>



</div>

</div>

<div class="footer-bottom">

© 2026 Velvet Escapes

</div>

</footer>

</body>

</html>