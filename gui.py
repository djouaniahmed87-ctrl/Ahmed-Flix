import json
import queue
from datetime import datetime

import customtkinter as ctk


def load_config(path="config.json"):
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


# ---------------------------------------------------------------------------
# Colour palette per state
# ---------------------------------------------------------------------------
STATE_COLOURS = {
    "IDLE": "#6c757d",
    "MONITORING": "#0d6efd",
    "WAITING": "#ffc107",
    "SNIPE_MODE": "#198754",
    "UNSUITABLE": "#dc3545",
}


class TradingGUI(ctk.CTk):
    """Modern 4-tab trading GUI powered by customtkinter."""

    def __init__(self, engine_queue, config_path="config.json"):
        super().__init__()

        self.config = load_config(config_path)
        app = self.config["app_settings"]

        ctk.set_appearance_mode(app.get("theme", "dark"))
        ctk.set_default_color_theme(app.get("color_theme", "blue"))

        self.title("TradingSniper Evolution")
        self.geometry("900x600")
        self.minsize(800, 500)

        self.engine_queue = engine_queue

        # ---- Tab view ----
        self.tabview = ctk.CTkTabview(self, corner_radius=10)
        self.tabview.pack(fill="both", expand=True, padx=10, pady=10)

        self.tab_dashboard = self.tabview.add("Dashboard")
        self.tab_analytics = self.tabview.add("Analytics")
        self.tab_trade_log = self.tabview.add("Trade Log")
        self.tab_settings = self.tabview.add("Settings")

        self._build_dashboard()
        self._build_analytics()
        self._build_trade_log()
        self._build_settings()

        # Start polling the queue
        self.after(100, self._check_queue)

    # ------------------------------------------------------------------
    # Tab 1 – Dashboard
    # ------------------------------------------------------------------
    def _build_dashboard(self):
        tab = self.tab_dashboard

        header = ctk.CTkLabel(tab, text="TradingSniper Evolution",
                              font=("Arial", 24, "bold"))
        header.pack(pady=(20, 5))

        self.status_label = ctk.CTkLabel(
            tab, text="IDLE", font=("Arial", 28, "bold"),
            text_color=STATE_COLOURS["IDLE"],
        )
        self.status_label.pack(pady=10)

        self.message_label = ctk.CTkLabel(
            tab,
            text=self.config["ui_messages"]["idle"],
            font=("Arial", 16),
        )
        self.message_label.pack(pady=5)

        info_frame = ctk.CTkFrame(tab, corner_radius=10)
        info_frame.pack(pady=20, padx=40, fill="x")

        ctk.CTkLabel(info_frame, text="Win Rate",
                     font=("Arial", 14)).grid(row=0, column=0, padx=30, pady=10)
        self.win_rate_label = ctk.CTkLabel(info_frame, text="0.00 %",
                                           font=("Arial", 20, "bold"))
        self.win_rate_label.grid(row=1, column=0, padx=30, pady=(0, 10))

        ctk.CTkLabel(info_frame, text="Total Trades",
                     font=("Arial", 14)).grid(row=0, column=1, padx=30, pady=10)
        self.total_trades_label = ctk.CTkLabel(info_frame, text="0",
                                               font=("Arial", 20, "bold"))
        self.total_trades_label.grid(row=1, column=1, padx=30, pady=(0, 10))

        ctk.CTkLabel(info_frame, text="Last Update",
                     font=("Arial", 14)).grid(row=0, column=2, padx=30, pady=10)
        self.time_label = ctk.CTkLabel(info_frame, text="--:--:--",
                                       font=("Arial", 20, "bold"))
        self.time_label.grid(row=1, column=2, padx=30, pady=(0, 10))

        info_frame.columnconfigure((0, 1, 2), weight=1)

    # ------------------------------------------------------------------
    # Tab 2 – Analytics
    # ------------------------------------------------------------------
    def _build_analytics(self):
        tab = self.tab_analytics

        ctk.CTkLabel(tab, text="Analytics",
                     font=("Arial", 22, "bold")).pack(pady=20)

        stats_frame = ctk.CTkFrame(tab, corner_radius=10)
        stats_frame.pack(pady=10, padx=40, fill="x")

        self.analytics_labels = {}
        for idx, (key, label_text) in enumerate([
            ("wins", "Winning Trades"),
            ("losses", "Losing Trades"),
            ("rate", "Win Rate (%)"),
            ("total", "Total Trades"),
        ]):
            ctk.CTkLabel(stats_frame, text=label_text,
                         font=("Arial", 14)).grid(row=0, column=idx, padx=20, pady=10)
            lbl = ctk.CTkLabel(stats_frame, text="0",
                               font=("Arial", 18, "bold"))
            lbl.grid(row=1, column=idx, padx=20, pady=(0, 10))
            self.analytics_labels[key] = lbl

        stats_frame.columnconfigure(tuple(range(4)), weight=1)

    # ------------------------------------------------------------------
    # Tab 3 – Trade Log
    # ------------------------------------------------------------------
    def _build_trade_log(self):
        tab = self.tab_trade_log

        ctk.CTkLabel(tab, text="Trade Log",
                     font=("Arial", 22, "bold")).pack(pady=20)

        self.log_textbox = ctk.CTkTextbox(tab, font=("Courier", 13),
                                          state="disabled", wrap="none")
        self.log_textbox.pack(fill="both", expand=True, padx=20, pady=(0, 20))

    # ------------------------------------------------------------------
    # Tab 4 – Settings
    # ------------------------------------------------------------------
    def _build_settings(self):
        tab = self.tab_settings

        ctk.CTkLabel(tab, text="Settings",
                     font=("Arial", 22, "bold")).pack(pady=20)

        settings_frame = ctk.CTkFrame(tab, corner_radius=10)
        settings_frame.pack(pady=10, padx=40, fill="x")

        logic = self.config["logic_settings"]
        self.setting_vars = {}
        for idx, (key, value) in enumerate(logic.items()):
            nice_name = key.replace("_", " ").title()
            ctk.CTkLabel(settings_frame, text=nice_name,
                         font=("Arial", 14)).grid(row=idx, column=0,
                                                   padx=20, pady=10, sticky="w")
            var = ctk.StringVar(value=str(value))
            entry = ctk.CTkEntry(settings_frame, textvariable=var, width=120)
            entry.grid(row=idx, column=1, padx=20, pady=10)
            self.setting_vars[key] = var

        settings_frame.columnconfigure(1, weight=1)

        ctk.CTkLabel(tab, text="Coordinates (read-only)",
                     font=("Arial", 14, "bold")).pack(pady=(20, 5))
        coords = self.config["coordinates"]
        for name, region in coords.items():
            ctk.CTkLabel(tab, text=f"  {name}: {region}",
                         font=("Courier", 12)).pack(anchor="w", padx=60)

    # ------------------------------------------------------------------
    # Queue consumer
    # ------------------------------------------------------------------
    def _check_queue(self):
        try:
            while True:
                msg = self.engine_queue.get_nowait()
                if "state" in msg:
                    self._apply_state(msg)
                if "trade" in msg:
                    self._append_trade(msg["trade"])
        except queue.Empty:
            pass
        self.after(100, self._check_queue)

    def _apply_state(self, msg):
        state = msg["state"]
        colour = STATE_COLOURS.get(state, "#ffffff")
        self.status_label.configure(text=state, text_color=colour)
        self.message_label.configure(text=msg.get("message", ""))
        self.win_rate_label.configure(text=f"{msg.get('win_rate', 0):.2f} %")
        self.total_trades_label.configure(text=str(msg.get("total_trades", 0)))
        self.time_label.configure(text=msg.get("timestamp", "--:--:--"))

    def _append_trade(self, trade):
        self.log_textbox.configure(state="normal")
        line = (
            f"#{trade['id']:>4}  |  {trade['result']:<5}  |  "
            f"WR: {trade['win_rate']:>6.2f}%  |  {trade['time']}\n"
        )
        self.log_textbox.insert("end", line)
        self.log_textbox.configure(state="disabled")
        self.log_textbox.see("end")

        # Update analytics tab
        wins = sum(1 for _ in [] if True)  # recalculated below
        total = trade["id"]
        rate = trade["win_rate"]
        wins = int(round(rate * total / 100))
        losses = total - wins
        self.analytics_labels["wins"].configure(text=str(wins))
        self.analytics_labels["losses"].configure(text=str(losses))
        self.analytics_labels["rate"].configure(text=f"{rate:.2f}")
        self.analytics_labels["total"].configure(text=str(total))
