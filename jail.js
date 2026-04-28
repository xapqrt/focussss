const start_btn = document.getElementById('start-btn');
const terminal_log = document.getElementById('terminal-log');
const terminal_input = document.getElementById('terminal-input');
const time_left = document.getElementById('time-left');
const strike_count = document.getElementById('strike-count');
const mode_label = document.getElementById('mode-label');
const penalty_overlay = document.getElementById('penalty-overlay');
const mins_box = document.getElementById('session-minutes');
const STRIKES_KEY = 'focus_jail_total_strikes';
const POL_INTERVAL_MS = 10 * 60 * 1000; 
const POL_TIMEOUT_MS = 15 * 1000; 
let session_end_at = 0;
let active = false;
let main_tick = null;
let pol_check_thing = null;
let pol_timeout_thing = null;
let waiting_pol = false;
let the_code = '';
let strikes = Number(localStorage.getItem(STRIKES_KEY) || 0);
let audio_ctx = null;
let alarm_nodes = [];




















// why the hell is the escape key so hard to block