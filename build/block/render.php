<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$achb_id   = wp_unique_id('bPluginsCustomHtml-');
$achb_html = $attributes['HTML'];
?>
<div <?php echo get_block_wrapper_attributes(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?> id='<?php echo esc_attr($achb_id); ?>'>
<?php
// Printed as written, like the core Custom HTML block: running the author's HTML, CSS and JavaScript is what
// this block does. WordPress filters the code with KSES when a user without unfiltered_html saves the post.
// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
echo $achb_html;
?>
</div>
