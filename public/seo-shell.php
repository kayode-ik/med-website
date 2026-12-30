<?php
/*
 * seo-shell.php (SEO)
 *
 * Sends index.html with a page-specific title, description and canonical URL
 * for the four app routes: /, /about, /services and /contact.
 * .htaccess sends those routes here. If this file is deleted, .htaccess falls
 * back to the plain index.html, so the site keeps working.
 * It reads index.html on every request, so a new build keeps working as is.
 *
 * Keep $pages in step with src/component/RouteSeo.jsx and sitemap.xml.
 */
$base = 'https://alternativesupportcare.com';
$pages = array(
    'home' => array(
        '/',
        'Alternative DDA Home Care | Disability Support in Maryland',
        'Alternative DDA Home Care offers respite, shared living, nursing, employment, transportation and community support for people with disabilities in Maryland.',
    ),
    'about' => array(
        '/about',
        'About Us | Alternative DDA Home Care',
        'Our mission and vision: residential, nursing and community supports that help people with disabilities live independently, with dignity, respect and choice.',
    ),
    'services' => array(
        '/services',
        'Our Services | Alternative DDA Home Care',
        'Respite, shared living, nursing, employment, transportation, community and personal support services for people with disabilities in Maryland.',
    ),
    'contact' => array(
        '/contact',
        'Contact Us | Alternative DDA Home Care',
        'Contact Alternative DDA Home Care at 100 Owings Ct, Suite 11, Reisterstown, MD 21136, or call +1 443-545-1660.',
    ),
);

$key = isset($_GET['r']) ? (string) $_GET['r'] : 'home';
if (!isset($pages[$key])) {
    http_response_code(404);
    header('Content-Type: text/plain; charset=UTF-8');
    echo 'Not found';
    exit;
}

$html = @file_get_contents(__DIR__ . '/index.html');
if ($html === false) {
    http_response_code(500);
    header('Content-Type: text/plain; charset=UTF-8');
    echo 'Temporarily unavailable';
    exit;
}

list($path, $title, $desc) = $pages[$key];
$e = function ($s) {
    return htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
};

// Drop the tags this file sets, so a build with or without them ends up with one of each.
$clean = preg_replace(array(
    '#<title>.*?</title>[ \t]*\r?\n?#is',
    '#<meta\s+name="description"[^>]*>[ \t]*\r?\n?#i',
    '#<link\s+rel="canonical"[^>]*>[ \t]*\r?\n?#i',
    '#<meta\s+property="og:(?:title|description|url)"[^>]*>[ \t]*\r?\n?#i',
), '', $html);
if ($clean !== null) {
    $html = $clean;
}

$url = $base . $path;
$tags = '<title>' . $e($title) . "</title>\n"
    . '    <meta name="description" content="' . $e($desc) . "\" />\n"
    . '    <link rel="canonical" href="' . $e($url) . "\" />\n"
    . '    <meta property="og:title" content="' . $e($title) . "\" />\n"
    . '    <meta property="og:description" content="' . $e($desc) . "\" />\n"
    . '    <meta property="og:url" content="' . $e($url) . "\" />\n";

$pos = stripos($html, '</head>');
if ($pos !== false) {
    $html = substr($html, 0, $pos) . '    ' . $tags . '  ' . substr($html, $pos);
}

// Plain-HTML copy of the page, put inside <div id="root"> for crawlers and readers that
// do not run JavaScript. It carries the same text the app draws. The app replaces it when it
// starts, and a small style hides it while JavaScript is on, so visitors never see it flash.
// The pieces live in seo-content/ next to this file: _nav.html, <page>.html and _footer.html.
// Edit them when the page text changes. If any piece is missing, nothing is added.
$dir = __DIR__ . '/seo-content/';
$parts = array();
foreach (array('_nav', $key, '_footer') as $name) {
    $piece = @file_get_contents($dir . $name . '.html');
    if ($piece !== false && trim($piece) !== '') {
        $parts[] = trim($piece);
    }
}
if (count($parts) === 3) {
    $static = '<div id="root"><div id="seo-static">' . "\n" . implode("\n", $parts) . "\n" . '</div></div>';
    $swapped = preg_replace_callback('#<div\s+id="root"\s*>\s*</div>#i', function () use ($static) {
        return $static;
    }, $html, 1, $count);
    $pos = stripos($html, '</head>');
    if ($swapped !== null && $count === 1 && $pos !== false) {
        $html = $swapped;
        $pos = stripos($html, '</head>');
        $head = '<script>document.documentElement.className+=" js"</script>' . "\n"
            . '    <style>.js #seo-static{display:none}</style>' . "\n  ";
        $html = substr($html, 0, $pos) . '    ' . $head . substr($html, $pos);
    }
}

header('Content-Type: text/html; charset=UTF-8');
echo $html;
