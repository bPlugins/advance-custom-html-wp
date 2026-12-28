<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$achb_id   = wp_unique_id('bPluginsCustomHtml-');
$achb_html = $attributes['HTML'];
?>
<div <?php echo get_block_wrapper_attributes(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?> id='<?php echo esc_attr($achb_id); ?>'>
<?php
// Intentionally not escaped: running the author's HTML, CSS and JavaScript is the purpose of this block,
// as with the core Custom HTML block. Escaping it here would break existing content.
// Security: WordPress runs KSES when the post is saved, so users without the unfiltered_html
// capability cannot store scripts, iframes or event handlers.
// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
echo $achb_html;
?>
</div>
