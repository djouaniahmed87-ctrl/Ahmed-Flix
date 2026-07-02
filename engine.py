import json
import time
import threading
import queue
from datetime import datetime


def load_config(path="config.json"):
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


class TradingEngine:
    """Trading engine with state management and message queue for GUI communication."""

    STATES = ("IDLE", "MONITORING", "WAITING", "SNIPE_MODE", "UNSUITABLE")

    def __init__(self, message_queue, config_path="config.json"):
        self.queue = message_queue
        self.config = load_config(config_path)
        self.logic = self.config["logic_settings"]
        self.ui_messages = self.config["ui_messages"]

        self.state = "IDLE"
        self.win_rate = 0.0
        self.total_trades = 0
        self.winning_trades = 0
        self.trade_log = []
        self.is_running = True

        self._last_reversal_time = 0
        self._lock = threading.Lock()

    # ------------------------------------------------------------------
    # State helpers
    # ------------------------------------------------------------------

    def update_state(self, new_state, message=None):
        """Transition to *new_state* and push a message to the GUI queue."""
        if new_state not in self.STATES:
            return
        with self._lock:
            self.state = new_state
        if message is None:
            key = new_state.lower()
            message = self.ui_messages.get(key, f"State: {new_state}")
        self.queue.put({
            "state": new_state,
            "message": message,
            "win_rate": self.win_rate,
            "total_trades": self.total_trades,
            "timestamp": datetime.now().strftime("%H:%M:%S"),
        })

    def record_trade(self, won):
        """Record a trade result and recalculate the win rate."""
        with self._lock:
            self.total_trades += 1
            if won:
                self.winning_trades += 1
            self.win_rate = (
                (self.winning_trades / self.total_trades) * 100
                if self.total_trades > 0
                else 0.0
            )
            entry = {
                "id": self.total_trades,
                "result": "WIN" if won else "LOSS",
                "win_rate": round(self.win_rate, 2),
                "time": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            }
            self.trade_log.append(entry)
        self.queue.put({"trade": entry})

    def can_reverse(self):
        """Check whether the reversal cooldown has elapsed."""
        return (time.time() - self._last_reversal_time) >= self.logic["reversal_cooldown"]

    def mark_reversal(self):
        self._last_reversal_time = time.time()

    # ------------------------------------------------------------------
    # Main loop (placeholder for HCV / N-Pattern logic)
    # ------------------------------------------------------------------

    def run(self):
        """Main engine loop. Override / extend with real analysis logic."""
        self.update_state("IDLE")
        while self.is_running:
            if self.state == "IDLE":
                self.update_state("MONITORING", self.ui_messages["monitoring"])
                time.sleep(self.logic["reinforcement_delay"])

            elif self.state == "MONITORING":
                # Placeholder: transition to WAITING when structure detected
                self.update_state("WAITING", self.ui_messages["waiting"])
                time.sleep(self.logic["reinforcement_delay"])

            elif self.state == "WAITING":
                # Placeholder: transition to SNIPE_MODE on N-Pattern confirmation
                self.update_state("SNIPE_MODE", self.ui_messages["snipe_mode"])
                time.sleep(self.logic["trade_duration"])

            elif self.state == "SNIPE_MODE":
                # Placeholder: simulate trade completion and return to IDLE
                self.update_state("IDLE", self.ui_messages["idle"])
                time.sleep(self.logic["reinforcement_delay"])

            else:
                time.sleep(1)

    def stop(self):
        self.is_running = False
