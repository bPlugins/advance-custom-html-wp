<?php
/**
 * Plugin Name: Advance Custom HTML
 * Description: Advance Custom HTML lets you write and display HTML, CSS, PHP, and other code snippets on WordPress with live preview and syntax highlighting. 
 * Version: 2.1.3
 * Author: bPlugins
 * Author URI: http://bplugins.com
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: advance-custom-html
 * @fs_premium_only /vendor/freemius, /includes/class-bplach-license-activation.php
 * @fs_free_only /vendor/freemius-lite
 */

if (!defined('ABSPATH')) {
	exit;
}

if (function_exists('achb_fs')) {
	achb_fs()->set_basename( true, __FILE__ );
} else {
	define('ACHB_VERSION', '2.1.3');
	define('ACHB_DIR_URL', plugin_dir_url(__FILE__));
	define('ACHB_DIR_PATH', plugin_dir_path(__FILE__));

	$fsStartPath  = dirname(__FILE__) . '/vendor/freemius/start.php';
	$bSDKInitPath = dirname(__FILE__) . '/vendor/freemius-lite/start.php';

	$hasPro  = file_exists($fsStartPath) || ('advance-custom-html-pro/advance-custom-html.php' === plugin_basename(__FILE__));
	$hasFree = !$hasPro && file_exists($bSDKInitPath);

	define('ACHB_HAS_PRO', $hasPro);
	define('ACHB_HAS_FREE', $hasFree);


	if (!function_exists('achb_fs')) {
		function achb_fs() {
			global $achb_fs;

			if (!isset($achb_fs)) {
				$fsStartPath = dirname(__FILE__) . '/vendor/freemius/start.php';
				$bSDKInitPath = dirname(__FILE__) . '/vendor/freemius-lite/start.php';

				if (ACHB_HAS_PRO && file_exists($fsStartPath)) {
					require_once $fsStartPath;
				} else if (file_exists($bSDKInitPath)) {
					require_once $bSDKInitPath;
				}

				$achbConfig = [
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

				$achb_fs = (ACHB_HAS_PRO && file_exists($fsStartPath)) ? fs_dynamic_init($achbConfig) : fs_lite_dynamic_init($achbConfig);
			}

			return $achb_fs;
		}

		achb_fs();
		do_action('achb_fs_loaded');
	}

	add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), function( $links ) {
		if ( current_user_can( 'manage_options' ) ) {
			$links[] = '<a href="' . esc_url( admin_url( 'tools.php?page=advanced-custom-html' ) ) . '" style="color:#FF7A00;font-weight:bold;">' . esc_html__( 'Help & Demos', 'advance-custom-html' ) . '</a>';

			// Black Friday: opens the in-admin sale page (includes/Deal.php) while the sale runs on a free site.
			if ( class_exists( '\ACHB\Admin\Deal' ) && \ACHB\Admin\Deal::isActive() ) {
				$links['bfcm-deal'] = sprintf(
					'<a href="%s" style="%s">%s</a>',
					esc_url( \ACHB\Admin\Deal::url() ),
					'color: #dc2626; font-weight: 700;',
					esc_html(
						sprintf(
							/* translators: %s: The discount, e.g. "45%" or "up to 60%". */
							__( 'Get Pro Now and Save %s in this BFCM!', 'advance-custom-html' ),
							\ACHB\Admin\Deal::offText()
						)
					)
				);
			}
		}

		return $links;
	} );

	// Black Friday / Cyber Monday Campaign Banner
	if ( ACHB_HAS_FREE && ! ACHB_HAS_PRO ) {
		// Black Friday sale page (bpl-tools DealPage). Holds the sale facts the campaign card and the plugins-page link read.
		require_once ACHB_DIR_PATH . 'includes/Deal.php';
		require_once ACHB_DIR_PATH . 'includes/BFCMCamping.php';
	}

	// Main Plugin Logic
	require_once ACHB_DIR_PATH . 'includes/class-bplach-main.php';
	new BPLACH_Main();
}

