<?php
/**
 * Plugin Name: Advance Custom HTML
 * Description: Add custom HTML, CSS and JavaScript to your pages with a code editor block that has live preview and syntax highlighting.
 * Version: 2.1.4
 * Author: bPlugins
 * Author URI: https://bplugins.com/
 * Requires at least: 6.6
 * Requires PHP: 7.2
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: advance-custom-html
 * @fs_premium_only /vendor/freemius, /includes/class-bplach-license-activation.php
 * @fs_free_only /vendor/freemius-lite
 */

if (!defined('ABSPATH')) {
	exit;
}

// Only one of the two versions may run. While the Pro version is loaded or active, this one steps aside and
// changes nothing. The file check covers a Pro folder that was deleted by hand while still marked as active.
$achb_pro_file = 'advance-custom-html-pro/advance-custom-html.php';
if (
	function_exists('achb_fs') ||
	(
		file_exists(WP_PLUGIN_DIR . '/' . $achb_pro_file) &&
		(
			in_array($achb_pro_file, (array) get_option('active_plugins', []), true) ||
			(is_multisite() && isset(((array) get_site_option('active_sitewide_plugins', []))[$achb_pro_file]))
		)
	)
) {
	return;
}

define('ACHB_VERSION', '2.1.4');
define('ACHB_DIR_URL', plugin_dir_url(__FILE__));
define('ACHB_DIR_PATH', plugin_dir_path(__FILE__));

$achb_fs_path  = dirname(__FILE__) . '/vendor/freemius/start.php';
$achb_fs_lite_path = dirname(__FILE__) . '/vendor/freemius-lite/start.php';

$achb_has_pro  = file_exists($achb_fs_path) || ('advance-custom-html-pro/advance-custom-html.php' === plugin_basename(__FILE__));
$achb_has_free = !$achb_has_pro && file_exists($achb_fs_lite_path);

define('ACHB_HAS_PRO', $achb_has_pro);
define('ACHB_HAS_FREE', $achb_has_free);


if (!function_exists('achb_fs')) {
	function achb_fs() {
		global $achb_fs;

		if (!isset($achb_fs)) {
			$achb_fs_path = dirname(__FILE__) . '/vendor/freemius/start.php';
			$achb_fs_lite_path = dirname(__FILE__) . '/vendor/freemius-lite/start.php';

			if (ACHB_HAS_PRO && file_exists($achb_fs_path)) {
				require_once $achb_fs_path;
			} else if (file_exists($achb_fs_lite_path)) {
				require_once $achb_fs_lite_path;
			}

			$achb_config = [
				'id' => '16894',
				'slug' => 'advance-custom-html',
				'premium_slug' => 'advance-custom-html-pro',
				'type' => 'plugin',
				'public_key' => 'pk_e99f567863d84a62f963ac66aeb42',
				'is_premium' => false,
				'premium_suffix' => 'Pro',
				'menu' => array(
					'slug' => 'advanced-custom-html',
					'first-path' => 'tools.php?page=advanced-custom-html#/dashboard',
					'contact' => false,
					'support' => false,
					'parent' => array(
						'slug' => 'tools.php',
					),
				)
			];

			$achb_fs = (ACHB_HAS_PRO && file_exists($achb_fs_path)) ? fs_dynamic_init($achb_config) : achb_fs_lite_dynamic_init($achb_config);
		}

		return $achb_fs;
	}

	achb_fs();
	do_action('achb_fs_loaded');
}

add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), function( $links ) {
	if ( current_user_can( 'manage_options' ) ) {
		$links[] = '<a href="' . esc_url( admin_url( 'tools.php?page=advanced-custom-html' ) ) . '" style="color:#FF7A00;font-weight:bold;">' . esc_html__( 'Help & Demos', 'advance-custom-html' ) . '</a>';
	}

	return $links;
} );

// Main Plugin Logic
require_once ACHB_DIR_PATH . 'includes/class-bplach-main.php';
new BPLACH_Main();
