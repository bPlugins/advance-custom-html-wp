<?php
/**
 * Freemius Lite SDK — Entry point.
 *
 * Consumer plugins call achb_fs_lite_dynamic_init() to bootstrap.
 *
 * @package BPlugins\FreemiusLite
 * @since   2.2.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once __DIR__ . '/inc/Uninstall.php';

require_once __DIR__ . '/inc/FreemiusAdmin.php';

class ACHB_BPluginsFSLite {

	/** SDK release. Also names the script handles, so different copies never share one. */
	const VERSION = '2.3.5';

	protected $config;
	public $prefix = '';
	protected $plugin_file;
	private $lc = null;

	public function __construct( array $config = [] ) {
		foreach ( [ '__FILE__', 'slug', 'id' ] as $key ) {
			if ( empty( $config[ $key ] ) ) {
				throw new \InvalidArgumentException( 'Freemius Lite: \'' . esc_html( $key ) . '\' is required in config.' );
			}
		}
		$this->plugin_file = $config['__FILE__'];
		$this->config      = (object) $config;
		$this->prefix      = $config['prefix'] ?? $config['slug'] ?? '';

		if ( is_admin() ) {
			new ACHB_FreemiusLiteAdmin( $this->config, $this->plugin_file );
		}

		// If the plugin was deactivated while the full Freemius SDK was loaded (for example by its Pro
		// plugin), Freemius registered its own uninstall callback for it. Deleting the plugin later with
		// only this SDK loaded would then end in a fatal error, so drop that callback first.
		add_action( 'uninstall_' . plugin_basename( $this->plugin_file ), [ $this, 'drop_full_sdk_uninstall_hook' ], 9 );

		// Deleting the plugin removes what the SDK stored for it. WordPress fires this action only for a
		// plugin with a registered uninstall callback (ACHB_FreemiusLiteAdmin registers one) and no uninstall.php;
		// a plugin with an uninstall.php calls achb_fs_lite_uninstall() there.
		add_action( 'uninstall_' . plugin_basename( $this->plugin_file ), [ $this, 'on_uninstall' ] );
	}

	/**
	 * Removes the plugin's opt-in data when the plugin is deleted.
	 */
	public function on_uninstall(): void {
		if ( function_exists( 'achb_fs_lite_uninstall' ) ) {
			achb_fs_lite_uninstall( (string) $this->config->slug );
		}
	}

	/**
	 * Removes the full Freemius SDK's uninstall callback when that SDK is not loaded.
	 */
	public function drop_full_sdk_uninstall_hook(): void {
		// Stored by this plugin's SDK copy before 2.1.4.
		remove_action( current_action(), [ 'FSActivate', '_uninstall_plugin' ] );
		if ( ! class_exists( 'Freemius' ) ) {
			remove_action( current_action(), [ 'Freemius', '_uninstall_plugin_hook' ] );
		}
	}

	public function is_premium(): bool {
		return (bool) ( $this->lc->isPipe ?? false );
	}

	public function can_use_premium_feature(): bool  { return $this->is_premium(); }
	public function can_use_premium_code(): bool      { return $this->is_premium(); }
	public function can_use_premium_code__premium_only(): bool { return $this->is_premium(); }
	public function is__premium_only(): bool          { return $this->is_premium(); }

	/**
	 * Kept for API compatibility. It does nothing: the SDK never deactivates plugins. (It used to
	 * deactivate the plugin that first defined the shared `{prefix}_fs()` function.)
	 */
	public function uninstall_plugin(): void {}

	/**
	 * Called by the main file of the Pro version when it is activated while this plugin is loaded.
	 * Only one of the two may run, so this plugin switches itself off. It never touches another plugin.
	 *
	 * @param bool   $is_premium Unused, part of the full Freemius SDK's signature.
	 * @param string $file       Main file of the copy that is loaded second.
	 */
	public function set_basename( $is_premium, $file ): void {
		$own = plugin_basename( $this->plugin_file );
		if ( plugin_basename( $file ) === $own ) {
			return;
		}
		// WordPress also loads the Pro file to delete it. Then nothing is switched off, and the uninstall callback of
		// the full Freemius SDK, which is not loaded now, is dropped: it would stop the deletion with a fatal error.
		if ( did_action( 'pre_uninstall_plugin' ) ) {
			add_action( 'uninstall_' . plugin_basename( $file ), [ $this, 'drop_full_sdk_uninstall_hook' ], 9 );
			return;
		}
		if ( ! function_exists( 'deactivate_plugins' ) ) {
			require_once ABSPATH . 'wp-admin/includes/plugin.php';
		}
		// One site of a network must not switch the plugin off for all other sites.
		if ( is_plugin_active_for_network( $own ) && ! is_network_admin() ) {
			return;
		}
		deactivate_plugins( $own );
	}

}

function achb_fs_lite_dynamic_init( array $module ) {
	if ( function_exists( 'fs_dynamic_init' ) ) {
		return fs_dynamic_init( $module );
	}
	if ( empty( $module['__FILE__'] ) ) {
		// phpcs:ignore WordPress.PHP.DevelopmentFunctions.error_log_debug_backtrace
		$c = debug_backtrace( DEBUG_BACKTRACE_IGNORE_ARGS, 1 );
		$module['__FILE__'] = $c[0]['file'] ?? null;
		if ( empty( $module['__FILE__'] ) ) {
			throw new \Error( 'Freemius Lite: __FILE__ required.' );
		}
	}
	return new ACHB_BPluginsFSLite( $module );
}
