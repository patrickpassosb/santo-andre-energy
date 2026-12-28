window.ENERGY_BUNDLE = {
  "summary": {
    "generated_at_utc": "2026-12-28T00:09:52.914617+00:00",
    "project": "santo-andre-energy",
    "version": "0.2.1",
    "region": {
      "name": "Santo André, SP",
      "ibge_code": "3547809",
      "utility": "Enel Distribuição São Paulo (CNPJ 61695227000193)",
      "active_customers_enel_live": 369650,
      "excluded_mega_cluster": "3549",
      "excluded_pb_homonym": "2513851"
    },
    "pre_registration": {
      "thresholds": {
        "core5": {
          "calib_window": "2020-01-01..2025-12-31",
          "n_positive_days": 2192,
          "alpha_ln_saidi": -0.689469,
          "beta_ln_saidi": 1.310275,
          "t_med_saidi_min": 13.2795,
          "median_daily_saidi_min": 0.5024,
          "p95_daily_saidi_min": 4.1367,
          "med_days_in_calib": 23
        },
        "excl1": {
          "calib_window": "2020-01-01..2025-12-31",
          "n_positive_days": 2102,
          "alpha_ln_saidi": -1.698916,
          "beta_ln_saidi": 2.152594,
          "t_med_saidi_min": 39.7483,
          "median_daily_saidi_min": 0.1517,
          "p95_daily_saidi_min": 5.8713,
          "med_days_in_calib": 9
        },
        "all10": {
          "calib_window": "2020-01-01..2025-12-31",
          "n_positive_days": 2192,
          "alpha_ln_saidi": -0.378765,
          "beta_ln_saidi": 1.137929,
          "t_med_saidi_min": 11.7759,
          "median_daily_saidi_min": 0.6587,
          "p95_daily_saidi_min": 4.2998,
          "med_days_in_calib": 29
        },
        "ibge26": {
          "calib_window": "frozen from core5 2020-2025 T_MED (zero 2026 calibration)",
          "t_med_saidi_min": 13.2795
        }
      },
      "plain_chi_threshold": 15000.0,
      "charter_chi_threshold": 10000.0,
      "causal_lag_rule": "completed calendar days <= D - L - 1 (shift=2 for 24h lead, shift=3 for 48h lead)",
      "monthly_climatology_med": {
        "1": 0.01136,
        "2": 0.00687,
        "3": 0.01641,
        "4": 0.00651,
        "5": 0.00126,
        "6": 0.0013,
        "7": 0.00631,
        "8": 0.00631,
        "9": 0.01172,
        "10": 0.02146,
        "11": 0.01172,
        "12": 0.03157
      },
      "monthly_climatology_elev": {
        "1": 0.11719,
        "2": 0.15057,
        "3": 0.11198,
        "4": 0.05108,
        "5": 0.04427,
        "6": 0.04032,
        "7": 0.04427,
        "8": 0.0651,
        "9": 0.07796,
        "10": 0.11719,
        "11": 0.07796,
        "12": 0.09635
      }
    },
    "panel_counts": {
      "train_days": 712,
      "test_2026_days": 304,
      "train_window": "2024-01-20..2025-12-31",
      "test_window": "2026-01-01..2026-10-31",
      "train_med_core5_days": 13,
      "test_2026_med_core5_days": 1,
      "test_2026_med_ibge26_days": 1,
      "train_elev_core5_days": 77,
      "test_2026_elev_core5_days": 22,
      "test_2026_elev_10k_core5_days": 44,
      "test_2026_elev_ibge26_days": 26,
      "test_2026_elev_weather_dominated": 17,
      "test_2026_elev_non_weather": 5
    },
    "experiments": {
      "med_24h": {
        "lead_days": 1,
        "lead_hours": 24,
        "target_col": "y_med_core5",
        "target_name": "IEEE_1366_MED",
        "train_window": "2024-01-20..2025-12-31",
        "test_window": "2026-01-01..2026-10-31",
        "selected_hyperparams_from_train_cv": {
          "ridge_alpha": 300.0,
          "ridge_soil_alpha": 300.0,
          "logreg_alpha": 20.0
        },
        "train_oof": {
          "BASE_CLIM": {
            "label": "Seasonal Climatology (No Weather)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.0799,
            "roc_auc": 0.8677,
            "brier": 0.01757,
            "brier_skill_vs_clim": 0.0,
            "brier_skill_vs_wind": -0.0352,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 13,
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.0212,
                0.1955
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.343,
                0.0157
              ],
              "brier_ci95": [
                0.0056,
                0.0322
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0025,
                0.0044
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.03157,
                "alerts_fired": 62,
                "alerts_per_year": 31.8,
                "tp_days": 6,
                "fp_days": 56,
                "fn_days": 7,
                "tn_days": 643,
                "false_alarms_per_year": 28.7,
                "precision": 0.0968,
                "recall_days": 0.4615,
                "f1_days": 0.16,
                "false_alarm_ratio": 0.9032,
                "episodes_total": 7,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.2857
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.03157,
                "alerts_fired": 62,
                "alerts_per_year": 31.8,
                "tp_days": 6,
                "fp_days": 56,
                "fn_days": 7,
                "tn_days": 643,
                "false_alarms_per_year": 28.7,
                "precision": 0.0968,
                "recall_days": 0.4615,
                "f1_days": 0.16,
                "false_alarm_ratio": 0.9032,
                "episodes_total": 7,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.2857
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 0,
                "fp_days": 19,
                "fn_days": 13,
                "tn_days": 680,
                "false_alarms_per_year": 9.7,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 7,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 6,
                "fp_days": 43,
                "fn_days": 7,
                "tn_days": 656,
                "false_alarms_per_year": 22.1,
                "precision": 0.1224,
                "recall_days": 0.4615,
                "f1_days": 0.1935,
                "false_alarm_ratio": 0.8776,
                "episodes_total": 7,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.2857
              }
            }
          },
          "BASE_WIND": {
            "label": "Simple Wind-Only Rule (GFS 24h Gust)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.1795,
            "roc_auc": 0.826,
            "brier": 0.01697,
            "brier_skill_vs_clim": 0.034,
            "brier_skill_vs_wind": 0.0,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 13,
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.0342,
                0.4656
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0,
                0.0
              ],
              "brier_ci95": [
                0.0073,
                0.0292
              ],
              "delta_brier_vs_wind_ci95": [
                0.0,
                0.0
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 50.98727,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 5,
                "fp_days": 15,
                "fn_days": 8,
                "tn_days": 684,
                "false_alarms_per_year": 7.7,
                "precision": 0.25,
                "recall_days": 0.3846,
                "f1_days": 0.303,
                "false_alarm_ratio": 0.75,
                "episodes_total": 7,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.4286
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 41.53388,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 7,
                "fp_days": 42,
                "fn_days": 6,
                "tn_days": 657,
                "false_alarms_per_year": 21.5,
                "precision": 0.1429,
                "recall_days": 0.5385,
                "f1_days": 0.2258,
                "false_alarm_ratio": 0.8571,
                "episodes_total": 7,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.5714
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 5,
                "fp_days": 14,
                "fn_days": 8,
                "tn_days": 685,
                "false_alarms_per_year": 7.2,
                "precision": 0.2632,
                "recall_days": 0.3846,
                "f1_days": 0.3125,
                "false_alarm_ratio": 0.7368,
                "episodes_total": 7,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.4286
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 7,
                "fp_days": 42,
                "fn_days": 6,
                "tn_days": 657,
                "false_alarms_per_year": 21.5,
                "precision": 0.1429,
                "recall_days": 0.5385,
                "f1_days": 0.2258,
                "false_alarm_ratio": 0.8571,
                "episodes_total": 7,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.5714
              }
            }
          },
          "MODEL_SEVERITY": {
            "label": "Physics Severity Ridge (GFS+ICON+CAPE+API, 24h)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.2325,
            "roc_auc": 0.8683,
            "brier": 0.01654,
            "brier_skill_vs_clim": 0.0584,
            "brier_skill_vs_wind": 0.0253,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 13,
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.038,
                0.4832
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0911,
                0.1752
              ],
              "brier_ci95": [
                0.0067,
                0.029
              ],
              "delta_brier_vs_wind_ci95": [
                -0.002,
                0.001
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.5526,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 3,
                "fp_days": 17,
                "fn_days": 10,
                "tn_days": 682,
                "false_alarms_per_year": 8.7,
                "precision": 0.15,
                "recall_days": 0.2308,
                "f1_days": 0.1818,
                "false_alarm_ratio": 0.85,
                "episodes_total": 7,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.2857
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.11872,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 7,
                "fp_days": 42,
                "fn_days": 6,
                "tn_days": 657,
                "false_alarms_per_year": 21.5,
                "precision": 0.1429,
                "recall_days": 0.5385,
                "f1_days": 0.2258,
                "false_alarm_ratio": 0.8571,
                "episodes_total": 7,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.5714
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 3,
                "fp_days": 16,
                "fn_days": 10,
                "tn_days": 683,
                "false_alarms_per_year": 8.2,
                "precision": 0.1579,
                "recall_days": 0.2308,
                "f1_days": 0.1875,
                "false_alarm_ratio": 0.8421,
                "episodes_total": 7,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.2857
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 7,
                "fp_days": 42,
                "fn_days": 6,
                "tn_days": 657,
                "false_alarms_per_year": 21.5,
                "precision": 0.1429,
                "recall_days": 0.5385,
                "f1_days": 0.2258,
                "false_alarm_ratio": 0.8571,
                "episodes_total": 7,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.5714
              }
            }
          },
          "MODEL_SEVERITY_SOIL": {
            "label": "Ablation: Ridge + True ERA5 Soil (24h)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.2306,
            "roc_auc": 0.8621,
            "brier": 0.0165,
            "brier_skill_vs_clim": 0.0609,
            "brier_skill_vs_wind": 0.0278,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 13,
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.0375,
                0.4812
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0937,
                0.1745
              ],
              "brier_ci95": [
                0.0066,
                0.029
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0021,
                0.0009
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.54466,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 3,
                "fp_days": 17,
                "fn_days": 10,
                "tn_days": 682,
                "false_alarms_per_year": 8.7,
                "precision": 0.15,
                "recall_days": 0.2308,
                "f1_days": 0.1818,
                "false_alarm_ratio": 0.85,
                "episodes_total": 7,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.2857
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.14098,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 7,
                "fp_days": 42,
                "fn_days": 6,
                "tn_days": 657,
                "false_alarms_per_year": 21.5,
                "precision": 0.1429,
                "recall_days": 0.5385,
                "f1_days": 0.2258,
                "false_alarm_ratio": 0.8571,
                "episodes_total": 7,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.5714
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 3,
                "fp_days": 16,
                "fn_days": 10,
                "tn_days": 683,
                "false_alarms_per_year": 8.2,
                "precision": 0.1579,
                "recall_days": 0.2308,
                "f1_days": 0.1875,
                "false_alarm_ratio": 0.8421,
                "episodes_total": 7,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.2857
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 7,
                "fp_days": 42,
                "fn_days": 6,
                "tn_days": 657,
                "false_alarms_per_year": 21.5,
                "precision": 0.1429,
                "recall_days": 0.5385,
                "f1_days": 0.2258,
                "false_alarm_ratio": 0.8571,
                "episodes_total": 7,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.5714
              }
            }
          },
          "MODEL_LOGREG": {
            "label": "L2 Logistic Regression (GFS+ICON+CAPE+API, 24h)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.2727,
            "roc_auc": 0.8267,
            "brier": 0.01614,
            "brier_skill_vs_clim": 0.0815,
            "brier_skill_vs_wind": 0.0492,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 13,
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.0394,
                0.5369
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0803,
                0.2637
              ],
              "brier_ci95": [
                0.0062,
                0.0285
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0026,
                0.0005
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.10665,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 3,
                "fp_days": 17,
                "fn_days": 10,
                "tn_days": 682,
                "false_alarms_per_year": 8.7,
                "precision": 0.15,
                "recall_days": 0.2308,
                "f1_days": 0.1818,
                "false_alarm_ratio": 0.85,
                "episodes_total": 7,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.2857
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.04484,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 8,
                "fp_days": 41,
                "fn_days": 5,
                "tn_days": 658,
                "false_alarms_per_year": 21.0,
                "precision": 0.1633,
                "recall_days": 0.6154,
                "f1_days": 0.2581,
                "false_alarm_ratio": 0.8367,
                "episodes_total": 7,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 5,
                "episode_onset_recall": 0.7143
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 3,
                "fp_days": 16,
                "fn_days": 10,
                "tn_days": 683,
                "false_alarms_per_year": 8.2,
                "precision": 0.1579,
                "recall_days": 0.2308,
                "f1_days": 0.1875,
                "false_alarm_ratio": 0.8421,
                "episodes_total": 7,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.2857
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 8,
                "fp_days": 41,
                "fn_days": 5,
                "tn_days": 658,
                "false_alarms_per_year": 21.0,
                "precision": 0.1633,
                "recall_days": 0.6154,
                "f1_days": 0.2581,
                "false_alarm_ratio": 0.8367,
                "episodes_total": 7,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 5,
                "episode_onset_recall": 0.7143
              }
            }
          },
          "MODEL_HGB": {
            "label": "Shallow Gradient Boosting (GFS+ICON+CAPE+API, 24h)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.1508,
            "roc_auc": 0.8243,
            "brier": 0.01702,
            "brier_skill_vs_clim": 0.0312,
            "brier_skill_vs_wind": -0.0029,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 13,
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.0434,
                0.3928
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.275,
                0.2182
              ],
              "brier_ci95": [
                0.0065,
                0.03
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0029,
                0.0032
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.55758,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 4,
                "fp_days": 16,
                "fn_days": 9,
                "tn_days": 683,
                "false_alarms_per_year": 8.2,
                "precision": 0.2,
                "recall_days": 0.3077,
                "f1_days": 0.2424,
                "false_alarm_ratio": 0.8,
                "episodes_total": 7,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.5714
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.12774,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 5,
                "fp_days": 44,
                "fn_days": 8,
                "tn_days": 655,
                "false_alarms_per_year": 22.6,
                "precision": 0.102,
                "recall_days": 0.3846,
                "f1_days": 0.1613,
                "false_alarm_ratio": 0.898,
                "episodes_total": 7,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.5714
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 4,
                "fp_days": 15,
                "fn_days": 9,
                "tn_days": 684,
                "false_alarms_per_year": 7.7,
                "precision": 0.2105,
                "recall_days": 0.3077,
                "f1_days": 0.25,
                "false_alarm_ratio": 0.7895,
                "episodes_total": 7,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.5714
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 5,
                "fp_days": 44,
                "fn_days": 8,
                "tn_days": 655,
                "false_alarms_per_year": 22.6,
                "precision": 0.102,
                "recall_days": 0.3846,
                "f1_days": 0.1613,
                "false_alarm_ratio": 0.898,
                "episodes_total": 7,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.5714
              }
            }
          }
        },
        "test_2026": {
          "BASE_CLIM": {
            "label": "Seasonal Climatology (No Weather)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.0081,
            "roc_auc": 0.6469,
            "brier": 0.00333,
            "brier_skill_vs_clim": 0.0,
            "brier_skill_vs_wind": 0.439,
            "bootstrap_95ci": {
              "insufficient_positives": true,
              "n_positives": 1,
              "block_len_days": 7,
              "n_valid_draws": 0,
              "pr_auc_ci95": [
                null,
                null
              ],
              "delta_pr_auc_vs_wind_ci95": [
                null,
                null
              ],
              "brier_ci95": [
                null,
                null
              ],
              "delta_brier_vs_wind_ci95": [
                null,
                null
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.03157,
                "alerts_fired": 0,
                "alerts_per_year": 0.0,
                "tp_days": 0,
                "fp_days": 0,
                "fn_days": 1,
                "tn_days": 303,
                "false_alarms_per_year": 0.0,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 0.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.03157,
                "alerts_fired": 0,
                "alerts_per_year": 0.0,
                "tp_days": 0,
                "fp_days": 0,
                "fn_days": 1,
                "tn_days": 303,
                "false_alarms_per_year": 0.0,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 0.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 0,
                "fp_days": 8,
                "fn_days": 1,
                "tn_days": 295,
                "false_alarms_per_year": 9.6,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 0,
                "fp_days": 21,
                "fn_days": 1,
                "tn_days": 282,
                "false_alarms_per_year": 25.2,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              }
            }
          },
          "BASE_WIND": {
            "label": "Simple Wind-Only Rule (GFS 24h Gust)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.05,
            "roc_auc": 0.9373,
            "brier": 0.00594,
            "brier_skill_vs_clim": -0.7825,
            "brier_skill_vs_wind": 0.0,
            "bootstrap_95ci": {
              "insufficient_positives": true,
              "n_positives": 1,
              "block_len_days": 7,
              "n_valid_draws": 0,
              "pr_auc_ci95": [
                null,
                null
              ],
              "delta_pr_auc_vs_wind_ci95": [
                null,
                null
              ],
              "brier_ci95": [
                null,
                null
              ],
              "delta_brier_vs_wind_ci95": [
                null,
                null
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 50.98727,
                "alerts_fired": 7,
                "alerts_per_year": 8.4,
                "tp_days": 0,
                "fp_days": 7,
                "fn_days": 1,
                "tn_days": 296,
                "false_alarms_per_year": 8.4,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 41.53388,
                "alerts_fired": 29,
                "alerts_per_year": 34.8,
                "tp_days": 1,
                "fp_days": 28,
                "fn_days": 0,
                "tn_days": 275,
                "false_alarms_per_year": 33.6,
                "precision": 0.0345,
                "recall_days": 1.0,
                "f1_days": 0.0667,
                "false_alarm_ratio": 0.9655,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 0,
                "fp_days": 8,
                "fn_days": 1,
                "tn_days": 295,
                "false_alarms_per_year": 9.6,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 1,
                "fp_days": 20,
                "fn_days": 0,
                "tn_days": 283,
                "false_alarms_per_year": 24.0,
                "precision": 0.0476,
                "recall_days": 1.0,
                "f1_days": 0.0909,
                "false_alarm_ratio": 0.9524,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            }
          },
          "MODEL_SEVERITY": {
            "label": "Physics Severity Ridge (GFS+ICON+CAPE+API, 24h)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.1111,
            "roc_auc": 0.9736,
            "brier": 0.00425,
            "brier_skill_vs_clim": -0.2744,
            "brier_skill_vs_wind": 0.2851,
            "bootstrap_95ci": {
              "insufficient_positives": true,
              "n_positives": 1,
              "block_len_days": 7,
              "n_valid_draws": 0,
              "pr_auc_ci95": [
                null,
                null
              ],
              "delta_pr_auc_vs_wind_ci95": [
                null,
                null
              ],
              "brier_ci95": [
                null,
                null
              ],
              "delta_brier_vs_wind_ci95": [
                null,
                null
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.5526,
                "alerts_fired": 6,
                "alerts_per_year": 7.2,
                "tp_days": 0,
                "fp_days": 6,
                "fn_days": 1,
                "tn_days": 297,
                "false_alarms_per_year": 7.2,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.11872,
                "alerts_fired": 18,
                "alerts_per_year": 21.6,
                "tp_days": 1,
                "fp_days": 17,
                "fn_days": 0,
                "tn_days": 286,
                "false_alarms_per_year": 20.4,
                "precision": 0.0556,
                "recall_days": 1.0,
                "f1_days": 0.1053,
                "false_alarm_ratio": 0.9444,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 0,
                "fp_days": 8,
                "fn_days": 1,
                "tn_days": 295,
                "false_alarms_per_year": 9.6,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 1,
                "fp_days": 20,
                "fn_days": 0,
                "tn_days": 283,
                "false_alarms_per_year": 24.0,
                "precision": 0.0476,
                "recall_days": 1.0,
                "f1_days": 0.0909,
                "false_alarm_ratio": 0.9524,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            }
          },
          "MODEL_SEVERITY_SOIL": {
            "label": "Ablation: Ridge + True ERA5 Soil (24h)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.125,
            "roc_auc": 0.9769,
            "brier": 0.00422,
            "brier_skill_vs_clim": -0.2648,
            "brier_skill_vs_wind": 0.2905,
            "bootstrap_95ci": {
              "insufficient_positives": true,
              "n_positives": 1,
              "block_len_days": 7,
              "n_valid_draws": 0,
              "pr_auc_ci95": [
                null,
                null
              ],
              "delta_pr_auc_vs_wind_ci95": [
                null,
                null
              ],
              "brier_ci95": [
                null,
                null
              ],
              "delta_brier_vs_wind_ci95": [
                null,
                null
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.54466,
                "alerts_fired": 6,
                "alerts_per_year": 7.2,
                "tp_days": 0,
                "fp_days": 6,
                "fn_days": 1,
                "tn_days": 297,
                "false_alarms_per_year": 7.2,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.14098,
                "alerts_fired": 17,
                "alerts_per_year": 20.4,
                "tp_days": 1,
                "fp_days": 16,
                "fn_days": 0,
                "tn_days": 287,
                "false_alarms_per_year": 19.2,
                "precision": 0.0588,
                "recall_days": 1.0,
                "f1_days": 0.1111,
                "false_alarm_ratio": 0.9412,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 1,
                "fp_days": 7,
                "fn_days": 0,
                "tn_days": 296,
                "false_alarms_per_year": 8.4,
                "precision": 0.125,
                "recall_days": 1.0,
                "f1_days": 0.2222,
                "false_alarm_ratio": 0.875,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 1,
                "fp_days": 20,
                "fn_days": 0,
                "tn_days": 283,
                "false_alarms_per_year": 24.0,
                "precision": 0.0476,
                "recall_days": 1.0,
                "f1_days": 0.0909,
                "false_alarm_ratio": 0.9524,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            }
          },
          "MODEL_LOGREG": {
            "label": "L2 Logistic Regression (GFS+ICON+CAPE+API, 24h)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.1111,
            "roc_auc": 0.9736,
            "brier": 0.00406,
            "brier_skill_vs_clim": -0.2168,
            "brier_skill_vs_wind": 0.3174,
            "bootstrap_95ci": {
              "insufficient_positives": true,
              "n_positives": 1,
              "block_len_days": 7,
              "n_valid_draws": 0,
              "pr_auc_ci95": [
                null,
                null
              ],
              "delta_pr_auc_vs_wind_ci95": [
                null,
                null
              ],
              "brier_ci95": [
                null,
                null
              ],
              "delta_brier_vs_wind_ci95": [
                null,
                null
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.10665,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 0,
                "fp_days": 8,
                "fn_days": 1,
                "tn_days": 295,
                "false_alarms_per_year": 9.6,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.04484,
                "alerts_fired": 16,
                "alerts_per_year": 19.2,
                "tp_days": 1,
                "fp_days": 15,
                "fn_days": 0,
                "tn_days": 288,
                "false_alarms_per_year": 18.0,
                "precision": 0.0625,
                "recall_days": 1.0,
                "f1_days": 0.1176,
                "false_alarm_ratio": 0.9375,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 0,
                "fp_days": 8,
                "fn_days": 1,
                "tn_days": 295,
                "false_alarms_per_year": 9.6,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 1,
                "fp_days": 20,
                "fn_days": 0,
                "tn_days": 283,
                "false_alarms_per_year": 24.0,
                "precision": 0.0476,
                "recall_days": 1.0,
                "f1_days": 0.0909,
                "false_alarm_ratio": 0.9524,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            }
          },
          "MODEL_HGB": {
            "label": "Shallow Gradient Boosting (GFS+ICON+CAPE+API, 24h)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.0357,
            "roc_auc": 0.9125,
            "brier": 0.0051,
            "brier_skill_vs_clim": -0.5315,
            "brier_skill_vs_wind": 0.1408,
            "bootstrap_95ci": {
              "insufficient_positives": true,
              "n_positives": 1,
              "block_len_days": 7,
              "n_valid_draws": 0,
              "pr_auc_ci95": [
                null,
                null
              ],
              "delta_pr_auc_vs_wind_ci95": [
                null,
                null
              ],
              "brier_ci95": [
                null,
                null
              ],
              "delta_brier_vs_wind_ci95": [
                null,
                null
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.55758,
                "alerts_fired": 11,
                "alerts_per_year": 13.2,
                "tp_days": 0,
                "fp_days": 11,
                "fn_days": 1,
                "tn_days": 292,
                "false_alarms_per_year": 13.2,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.12774,
                "alerts_fired": 18,
                "alerts_per_year": 21.6,
                "tp_days": 0,
                "fp_days": 18,
                "fn_days": 1,
                "tn_days": 285,
                "false_alarms_per_year": 21.6,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 0,
                "fp_days": 8,
                "fn_days": 1,
                "tn_days": 295,
                "false_alarms_per_year": 9.6,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 0,
                "fp_days": 21,
                "fn_days": 1,
                "tn_days": 282,
                "false_alarms_per_year": 25.2,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              }
            }
          }
        },
        "test_2026_geo_sensitivity": {
          "core5_med": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.05,
              "roc_auc": 0.9373,
              "brier": 0.00594,
              "brier_skill_vs_clim": -0.7825,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 0,
                  "fp_days": 7,
                  "fn_days": 1,
                  "tn_days": 296,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 1,
                  "fp_days": 28,
                  "fn_days": 0,
                  "tn_days": 275,
                  "false_alarms_per_year": 33.6,
                  "precision": 0.0345,
                  "recall_days": 1.0,
                  "f1_days": 0.0667,
                  "false_alarm_ratio": 0.9655,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1111,
              "roc_auc": 0.9736,
              "brier": 0.00425,
              "brier_skill_vs_clim": -0.2744,
              "brier_skill_vs_wind": 0.2851,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 0,
                  "fp_days": 6,
                  "fn_days": 1,
                  "tn_days": 297,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 1,
                  "fp_days": 17,
                  "fn_days": 0,
                  "tn_days": 286,
                  "false_alarms_per_year": 20.4,
                  "precision": 0.0556,
                  "recall_days": 1.0,
                  "f1_days": 0.1053,
                  "false_alarm_ratio": 0.9444,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "excl1_med": {
            "n_positive_days": 0,
            "n_episodes": 0,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 0,
              "n_episodes": 0,
              "pr_auc": 0.0,
              "roc_auc": 0.5,
              "brier": 0.00303,
              "brier_skill_vs_clim": -24.6207,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 0,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 0,
                  "fp_days": 7,
                  "fn_days": 0,
                  "tn_days": 297,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 0,
                  "fp_days": 29,
                  "fn_days": 0,
                  "tn_days": 275,
                  "false_alarms_per_year": 34.8,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 0,
                  "tn_days": 296,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 0,
                  "fp_days": 21,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 0,
              "n_episodes": 0,
              "pr_auc": 0.0,
              "roc_auc": 0.5,
              "brier": 0.00165,
              "brier_skill_vs_clim": -12.9527,
              "brier_skill_vs_wind": 0.4554,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 0,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 0,
                  "fp_days": 6,
                  "fn_days": 0,
                  "tn_days": 298,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 0,
                  "fp_days": 18,
                  "fn_days": 0,
                  "tn_days": 286,
                  "false_alarms_per_year": 21.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 0,
                  "tn_days": 296,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 0,
                  "fp_days": 21,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              }
            }
          },
          "all10_med": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.05,
              "roc_auc": 0.9373,
              "brier": 0.00594,
              "brier_skill_vs_clim": -0.7825,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 0,
                  "fp_days": 7,
                  "fn_days": 1,
                  "tn_days": 296,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 1,
                  "fp_days": 28,
                  "fn_days": 0,
                  "tn_days": 275,
                  "false_alarms_per_year": 33.6,
                  "precision": 0.0345,
                  "recall_days": 1.0,
                  "f1_days": 0.0667,
                  "false_alarm_ratio": 0.9655,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1111,
              "roc_auc": 0.9736,
              "brier": 0.00425,
              "brier_skill_vs_clim": -0.2744,
              "brier_skill_vs_wind": 0.2851,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 0,
                  "fp_days": 6,
                  "fn_days": 1,
                  "tn_days": 297,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 1,
                  "fp_days": 17,
                  "fn_days": 0,
                  "tn_days": 286,
                  "false_alarms_per_year": 20.4,
                  "precision": 0.0556,
                  "recall_days": 1.0,
                  "f1_days": 0.1053,
                  "false_alarm_ratio": 0.9444,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "ibge26_med": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.05,
              "roc_auc": 0.9373,
              "brier": 0.00594,
              "brier_skill_vs_clim": -0.7825,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 0,
                  "fp_days": 7,
                  "fn_days": 1,
                  "tn_days": 296,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 1,
                  "fp_days": 28,
                  "fn_days": 0,
                  "tn_days": 275,
                  "false_alarms_per_year": 33.6,
                  "precision": 0.0345,
                  "recall_days": 1.0,
                  "f1_days": 0.0667,
                  "false_alarm_ratio": 0.9655,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1111,
              "roc_auc": 0.9736,
              "brier": 0.00425,
              "brier_skill_vs_clim": -0.2744,
              "brier_skill_vs_wind": 0.2851,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 0,
                  "fp_days": 6,
                  "fn_days": 1,
                  "tn_days": 297,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 1,
                  "fp_days": 17,
                  "fn_days": 0,
                  "tn_days": 286,
                  "false_alarms_per_year": 20.4,
                  "precision": 0.0556,
                  "recall_days": 1.0,
                  "f1_days": 0.1053,
                  "false_alarm_ratio": 0.9444,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "core5_elev_15k": {
            "n_positive_days": 22,
            "n_episodes": 21,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 22,
              "n_episodes": 21,
              "pr_auc": 0.1552,
              "roc_auc": 0.5988,
              "brier": 0.06788,
              "brier_skill_vs_clim": 0.0407,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 22,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0628,
                  0.3059
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0427,
                  0.0935
                ],
                "delta_brier_vs_wind_ci95": [
                  0.0,
                  0.0
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 1,
                  "fp_days": 6,
                  "fn_days": 21,
                  "tn_days": 276,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.1429,
                  "recall_days": 0.0455,
                  "f1_days": 0.069,
                  "false_alarm_ratio": 0.8571,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0476
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 4,
                  "fp_days": 25,
                  "fn_days": 18,
                  "tn_days": 257,
                  "false_alarms_per_year": 30.0,
                  "precision": 0.1379,
                  "recall_days": 0.1818,
                  "f1_days": 0.1569,
                  "false_alarm_ratio": 0.8621,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.1905
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 1,
                  "fp_days": 7,
                  "fn_days": 21,
                  "tn_days": 275,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.125,
                  "recall_days": 0.0455,
                  "f1_days": 0.0667,
                  "false_alarm_ratio": 0.875,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0476
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 4,
                  "fp_days": 17,
                  "fn_days": 18,
                  "tn_days": 265,
                  "false_alarms_per_year": 20.4,
                  "precision": 0.1905,
                  "recall_days": 0.1818,
                  "f1_days": 0.186,
                  "false_alarm_ratio": 0.8095,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.1905
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 22,
              "n_episodes": 21,
              "pr_auc": 0.1484,
              "roc_auc": 0.6259,
              "brier": 0.06889,
              "brier_skill_vs_clim": 0.0264,
              "brier_skill_vs_wind": -0.0149,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 22,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0709,
                  0.3145
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  -0.0626,
                  0.0693
                ],
                "brier_ci95": [
                  0.0444,
                  0.0943
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0011,
                  0.0046
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 2,
                  "fp_days": 4,
                  "fn_days": 20,
                  "tn_days": 278,
                  "false_alarms_per_year": 4.8,
                  "precision": 0.3333,
                  "recall_days": 0.0909,
                  "f1_days": 0.1429,
                  "false_alarm_ratio": 0.6667,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.0952
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 4,
                  "fp_days": 14,
                  "fn_days": 18,
                  "tn_days": 268,
                  "false_alarms_per_year": 16.8,
                  "precision": 0.2222,
                  "recall_days": 0.1818,
                  "f1_days": 0.2,
                  "false_alarm_ratio": 0.7778,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.1905
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 20,
                  "tn_days": 276,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0909,
                  "f1_days": 0.1333,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.0952
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 4,
                  "fp_days": 17,
                  "fn_days": 18,
                  "tn_days": 265,
                  "false_alarms_per_year": 20.4,
                  "precision": 0.1905,
                  "recall_days": 0.1818,
                  "f1_days": 0.186,
                  "false_alarm_ratio": 0.8095,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.1905
                }
              }
            }
          },
          "core5_elev_10k": {
            "n_positive_days": 44,
            "n_episodes": 34,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 44,
              "n_episodes": 34,
              "pr_auc": 0.2166,
              "roc_auc": 0.625,
              "brier": 0.13812,
              "brier_skill_vs_clim": 0.0228,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 44,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.1322,
                  0.3365
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0961,
                  0.1849
                ],
                "delta_brier_vs_wind_ci95": [
                  0.0,
                  0.0
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 1,
                  "fp_days": 6,
                  "fn_days": 43,
                  "tn_days": 254,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.1429,
                  "recall_days": 0.0227,
                  "f1_days": 0.0392,
                  "false_alarm_ratio": 0.8571,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 6,
                  "fp_days": 23,
                  "fn_days": 38,
                  "tn_days": 237,
                  "false_alarms_per_year": 27.6,
                  "precision": 0.2069,
                  "recall_days": 0.1364,
                  "f1_days": 0.1644,
                  "false_alarm_ratio": 0.7931,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.1176
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 1,
                  "fp_days": 7,
                  "fn_days": 43,
                  "tn_days": 253,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.125,
                  "recall_days": 0.0227,
                  "f1_days": 0.0385,
                  "false_alarm_ratio": 0.875,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 5,
                  "fp_days": 16,
                  "fn_days": 39,
                  "tn_days": 244,
                  "false_alarms_per_year": 19.2,
                  "precision": 0.2381,
                  "recall_days": 0.1136,
                  "f1_days": 0.1538,
                  "false_alarm_ratio": 0.7619,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 3,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.0882
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 44,
              "n_episodes": 34,
              "pr_auc": 0.2515,
              "roc_auc": 0.6838,
              "brier": 0.1384,
              "brier_skill_vs_clim": 0.0208,
              "brier_skill_vs_wind": -0.002,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 44,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.153,
                  0.396
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  -0.0112,
                  0.1005
                ],
                "brier_ci95": [
                  0.096,
                  0.1842
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0021,
                  0.0039
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 2,
                  "fp_days": 4,
                  "fn_days": 42,
                  "tn_days": 256,
                  "false_alarms_per_year": 4.8,
                  "precision": 0.3333,
                  "recall_days": 0.0455,
                  "f1_days": 0.08,
                  "false_alarm_ratio": 0.6667,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.0294
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 6,
                  "fp_days": 12,
                  "fn_days": 38,
                  "tn_days": 248,
                  "false_alarms_per_year": 14.4,
                  "precision": 0.3333,
                  "recall_days": 0.1364,
                  "f1_days": 0.1935,
                  "false_alarm_ratio": 0.6667,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.1176
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 42,
                  "tn_days": 254,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0455,
                  "f1_days": 0.0769,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.0294
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 6,
                  "fp_days": 15,
                  "fn_days": 38,
                  "tn_days": 245,
                  "false_alarms_per_year": 18.0,
                  "precision": 0.2857,
                  "recall_days": 0.1364,
                  "f1_days": 0.1846,
                  "false_alarm_ratio": 0.7143,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.1176
                }
              }
            }
          },
          "ibge26_elev_15k": {
            "n_positive_days": 26,
            "n_episodes": 23,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 26,
              "n_episodes": 23,
              "pr_auc": 0.2084,
              "roc_auc": 0.6385,
              "brier": 0.07917,
              "brier_skill_vs_clim": 0.0536,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 26,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0949,
                  0.3875
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0492,
                  0.1112
                ],
                "delta_brier_vs_wind_ci95": [
                  0.0,
                  0.0
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 2,
                  "fp_days": 5,
                  "fn_days": 24,
                  "tn_days": 273,
                  "false_alarms_per_year": 6.0,
                  "precision": 0.2857,
                  "recall_days": 0.0769,
                  "f1_days": 0.1212,
                  "false_alarm_ratio": 0.7143,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.087
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 7,
                  "fp_days": 22,
                  "fn_days": 19,
                  "tn_days": 256,
                  "false_alarms_per_year": 26.4,
                  "precision": 0.2414,
                  "recall_days": 0.2692,
                  "f1_days": 0.2545,
                  "false_alarm_ratio": 0.7586,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 6,
                  "episodes_caught_any_day": 6,
                  "episode_onset_recall": 0.2609
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 24,
                  "tn_days": 272,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0769,
                  "f1_days": 0.1176,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.087
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 6,
                  "fp_days": 15,
                  "fn_days": 20,
                  "tn_days": 263,
                  "false_alarms_per_year": 18.0,
                  "precision": 0.2857,
                  "recall_days": 0.2308,
                  "f1_days": 0.2553,
                  "false_alarm_ratio": 0.7143,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 5,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.2174
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 26,
              "n_episodes": 23,
              "pr_auc": 0.2054,
              "roc_auc": 0.655,
              "brier": 0.08036,
              "brier_skill_vs_clim": 0.0394,
              "brier_skill_vs_wind": -0.0151,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 26,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0954,
                  0.3983
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  -0.0733,
                  0.0748
                ],
                "brier_ci95": [
                  0.0506,
                  0.1111
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.001,
                  0.0049
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 2,
                  "fp_days": 4,
                  "fn_days": 24,
                  "tn_days": 274,
                  "false_alarms_per_year": 4.8,
                  "precision": 0.3333,
                  "recall_days": 0.0769,
                  "f1_days": 0.125,
                  "false_alarm_ratio": 0.6667,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.087
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 7,
                  "fp_days": 11,
                  "fn_days": 19,
                  "tn_days": 267,
                  "false_alarms_per_year": 13.2,
                  "precision": 0.3889,
                  "recall_days": 0.2692,
                  "f1_days": 0.3182,
                  "false_alarm_ratio": 0.6111,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 6,
                  "episodes_caught_any_day": 6,
                  "episode_onset_recall": 0.2609
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 24,
                  "tn_days": 272,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0769,
                  "f1_days": 0.1176,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.087
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 7,
                  "fp_days": 14,
                  "fn_days": 19,
                  "tn_days": 264,
                  "false_alarms_per_year": 16.8,
                  "precision": 0.3333,
                  "recall_days": 0.2692,
                  "f1_days": 0.2979,
                  "false_alarm_ratio": 0.6667,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 6,
                  "episodes_caught_any_day": 6,
                  "episode_onset_recall": 0.2609
                }
              }
            }
          }
        }
      },
      "med_48h": {
        "lead_days": 2,
        "lead_hours": 48,
        "target_col": "y_med_core5",
        "target_name": "IEEE_1366_MED",
        "train_window": "2024-01-20..2025-12-31",
        "test_window": "2026-01-01..2026-10-31",
        "selected_hyperparams_from_train_cv": {
          "ridge_alpha": 300.0,
          "ridge_soil_alpha": 3.0,
          "logreg_alpha": 10.0
        },
        "train_oof": {
          "BASE_CLIM": {
            "label": "Seasonal Climatology (No Weather)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.0799,
            "roc_auc": 0.8677,
            "brier": 0.01757,
            "brier_skill_vs_clim": 0.0,
            "brier_skill_vs_wind": -0.039,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 13,
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.0212,
                0.1955
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.3267,
                0.0189
              ],
              "brier_ci95": [
                0.0056,
                0.0322
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0019,
                0.0039
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.03157,
                "alerts_fired": 62,
                "alerts_per_year": 31.8,
                "tp_days": 6,
                "fp_days": 56,
                "fn_days": 7,
                "tn_days": 643,
                "false_alarms_per_year": 28.7,
                "precision": 0.0968,
                "recall_days": 0.4615,
                "f1_days": 0.16,
                "false_alarm_ratio": 0.9032,
                "episodes_total": 7,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.2857
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.03157,
                "alerts_fired": 62,
                "alerts_per_year": 31.8,
                "tp_days": 6,
                "fp_days": 56,
                "fn_days": 7,
                "tn_days": 643,
                "false_alarms_per_year": 28.7,
                "precision": 0.0968,
                "recall_days": 0.4615,
                "f1_days": 0.16,
                "false_alarm_ratio": 0.9032,
                "episodes_total": 7,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.2857
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 0,
                "fp_days": 19,
                "fn_days": 13,
                "tn_days": 680,
                "false_alarms_per_year": 9.7,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 7,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 6,
                "fp_days": 43,
                "fn_days": 7,
                "tn_days": 656,
                "false_alarms_per_year": 22.1,
                "precision": 0.1224,
                "recall_days": 0.4615,
                "f1_days": 0.1935,
                "false_alarm_ratio": 0.8776,
                "episodes_total": 7,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.2857
              }
            }
          },
          "BASE_WIND": {
            "label": "Simple Wind-Only Rule (GFS 48h Gust)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.1761,
            "roc_auc": 0.8694,
            "brier": 0.01691,
            "brier_skill_vs_clim": 0.0375,
            "brier_skill_vs_wind": 0.0,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 13,
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.0347,
                0.4475
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0,
                0.0
              ],
              "brier_ci95": [
                0.007,
                0.0291
              ],
              "delta_brier_vs_wind_ci95": [
                0.0,
                0.0
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 52.6,
                "alerts_fired": 22,
                "alerts_per_year": 11.3,
                "tp_days": 5,
                "fp_days": 17,
                "fn_days": 8,
                "tn_days": 682,
                "false_alarms_per_year": 8.7,
                "precision": 0.2273,
                "recall_days": 0.3846,
                "f1_days": 0.2857,
                "false_alarm_ratio": 0.7727,
                "episodes_total": 7,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.4286
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 42.60041,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 7,
                "fp_days": 42,
                "fn_days": 6,
                "tn_days": 657,
                "false_alarms_per_year": 21.5,
                "precision": 0.1429,
                "recall_days": 0.5385,
                "f1_days": 0.2258,
                "false_alarm_ratio": 0.8571,
                "episodes_total": 7,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.5714
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 5,
                "fp_days": 14,
                "fn_days": 8,
                "tn_days": 685,
                "false_alarms_per_year": 7.2,
                "precision": 0.2632,
                "recall_days": 0.3846,
                "f1_days": 0.3125,
                "false_alarm_ratio": 0.7368,
                "episodes_total": 7,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.4286
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 7,
                "fp_days": 42,
                "fn_days": 6,
                "tn_days": 657,
                "false_alarms_per_year": 21.5,
                "precision": 0.1429,
                "recall_days": 0.5385,
                "f1_days": 0.2258,
                "false_alarm_ratio": 0.8571,
                "episodes_total": 7,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.5714
              }
            }
          },
          "MODEL_SEVERITY": {
            "label": "Physics Severity Ridge (GFS+ICON+CAPE+API, 48h)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.1807,
            "roc_auc": 0.876,
            "brier": 0.01732,
            "brier_skill_vs_clim": 0.0142,
            "brier_skill_vs_wind": -0.0242,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 13,
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.0462,
                0.4548
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.083,
                0.1677
              ],
              "brier_ci95": [
                0.0068,
                0.0302
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0013,
                0.0025
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.5016,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 4,
                "fp_days": 16,
                "fn_days": 9,
                "tn_days": 683,
                "false_alarms_per_year": 8.2,
                "precision": 0.2,
                "recall_days": 0.3077,
                "f1_days": 0.2424,
                "false_alarm_ratio": 0.8,
                "episodes_total": 7,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.4286
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.12035,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 7,
                "fp_days": 42,
                "fn_days": 6,
                "tn_days": 657,
                "false_alarms_per_year": 21.5,
                "precision": 0.1429,
                "recall_days": 0.5385,
                "f1_days": 0.2258,
                "false_alarm_ratio": 0.8571,
                "episodes_total": 7,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.4286
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 4,
                "fp_days": 15,
                "fn_days": 9,
                "tn_days": 684,
                "false_alarms_per_year": 7.7,
                "precision": 0.2105,
                "recall_days": 0.3077,
                "f1_days": 0.25,
                "false_alarm_ratio": 0.7895,
                "episodes_total": 7,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.4286
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 7,
                "fp_days": 42,
                "fn_days": 6,
                "tn_days": 657,
                "false_alarms_per_year": 21.5,
                "precision": 0.1429,
                "recall_days": 0.5385,
                "f1_days": 0.2258,
                "false_alarm_ratio": 0.8571,
                "episodes_total": 7,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.4286
              }
            }
          },
          "MODEL_SEVERITY_SOIL": {
            "label": "Ablation: Ridge + True ERA5 Soil (48h)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.1874,
            "roc_auc": 0.8727,
            "brier": 0.01743,
            "brier_skill_vs_clim": 0.0077,
            "brier_skill_vs_wind": -0.031,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 13,
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.0447,
                0.4703
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0709,
                0.1732
              ],
              "brier_ci95": [
                0.0065,
                0.0307
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0014,
                0.0027
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.5748,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 4,
                "fp_days": 16,
                "fn_days": 9,
                "tn_days": 683,
                "false_alarms_per_year": 8.2,
                "precision": 0.2,
                "recall_days": 0.3077,
                "f1_days": 0.2424,
                "false_alarm_ratio": 0.8,
                "episodes_total": 7,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.4286
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.20015,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 7,
                "fp_days": 42,
                "fn_days": 6,
                "tn_days": 657,
                "false_alarms_per_year": 21.5,
                "precision": 0.1429,
                "recall_days": 0.5385,
                "f1_days": 0.2258,
                "false_alarm_ratio": 0.8571,
                "episodes_total": 7,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.4286
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 4,
                "fp_days": 15,
                "fn_days": 9,
                "tn_days": 684,
                "false_alarms_per_year": 7.7,
                "precision": 0.2105,
                "recall_days": 0.3077,
                "f1_days": 0.25,
                "false_alarm_ratio": 0.7895,
                "episodes_total": 7,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.4286
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 7,
                "fp_days": 42,
                "fn_days": 6,
                "tn_days": 657,
                "false_alarms_per_year": 21.5,
                "precision": 0.1429,
                "recall_days": 0.5385,
                "f1_days": 0.2258,
                "false_alarm_ratio": 0.8571,
                "episodes_total": 7,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.4286
              }
            }
          },
          "MODEL_LOGREG": {
            "label": "L2 Logistic Regression (GFS+ICON+CAPE+API, 48h)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.1976,
            "roc_auc": 0.8539,
            "brier": 0.01647,
            "brier_skill_vs_clim": 0.0626,
            "brier_skill_vs_wind": 0.0261,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 13,
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.0417,
                0.48
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0772,
                0.1997
              ],
              "brier_ci95": [
                0.0064,
                0.0288
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0023,
                0.0011
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.10846,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 4,
                "fp_days": 16,
                "fn_days": 9,
                "tn_days": 683,
                "false_alarms_per_year": 8.2,
                "precision": 0.2,
                "recall_days": 0.3077,
                "f1_days": 0.2424,
                "false_alarm_ratio": 0.8,
                "episodes_total": 7,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.4286
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.0458,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 6,
                "fp_days": 43,
                "fn_days": 7,
                "tn_days": 656,
                "false_alarms_per_year": 22.1,
                "precision": 0.1224,
                "recall_days": 0.4615,
                "f1_days": 0.1935,
                "false_alarm_ratio": 0.8776,
                "episodes_total": 7,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.4286
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 4,
                "fp_days": 15,
                "fn_days": 9,
                "tn_days": 684,
                "false_alarms_per_year": 7.7,
                "precision": 0.2105,
                "recall_days": 0.3077,
                "f1_days": 0.25,
                "false_alarm_ratio": 0.7895,
                "episodes_total": 7,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.4286
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 6,
                "fp_days": 43,
                "fn_days": 7,
                "tn_days": 656,
                "false_alarms_per_year": 22.1,
                "precision": 0.1224,
                "recall_days": 0.4615,
                "f1_days": 0.1935,
                "false_alarm_ratio": 0.8776,
                "episodes_total": 7,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.4286
              }
            }
          },
          "MODEL_HGB": {
            "label": "Shallow Gradient Boosting (GFS+ICON+CAPE+API, 48h)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.1084,
            "roc_auc": 0.8314,
            "brier": 0.01767,
            "brier_skill_vs_clim": -0.0059,
            "brier_skill_vs_wind": -0.0451,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 13,
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.0368,
                0.2594
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.2797,
                0.0855
              ],
              "brier_ci95": [
                0.0067,
                0.0313
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0014,
                0.0035
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.43511,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 3,
                "fp_days": 17,
                "fn_days": 10,
                "tn_days": 682,
                "false_alarms_per_year": 8.7,
                "precision": 0.15,
                "recall_days": 0.2308,
                "f1_days": 0.1818,
                "false_alarm_ratio": 0.85,
                "episodes_total": 7,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.4286
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.1078,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 5,
                "fp_days": 44,
                "fn_days": 8,
                "tn_days": 655,
                "false_alarms_per_year": 22.6,
                "precision": 0.102,
                "recall_days": 0.3846,
                "f1_days": 0.1613,
                "false_alarm_ratio": 0.898,
                "episodes_total": 7,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.5714
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 3,
                "fp_days": 16,
                "fn_days": 10,
                "tn_days": 683,
                "false_alarms_per_year": 8.2,
                "precision": 0.1579,
                "recall_days": 0.2308,
                "f1_days": 0.1875,
                "false_alarm_ratio": 0.8421,
                "episodes_total": 7,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.4286
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 5,
                "fp_days": 44,
                "fn_days": 8,
                "tn_days": 655,
                "false_alarms_per_year": 22.6,
                "precision": 0.102,
                "recall_days": 0.3846,
                "f1_days": 0.1613,
                "false_alarm_ratio": 0.898,
                "episodes_total": 7,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.5714
              }
            }
          }
        },
        "test_2026": {
          "BASE_CLIM": {
            "label": "Seasonal Climatology (No Weather)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.0081,
            "roc_auc": 0.6469,
            "brier": 0.00333,
            "brier_skill_vs_clim": 0.0,
            "brier_skill_vs_wind": 0.3948,
            "bootstrap_95ci": {
              "insufficient_positives": true,
              "n_positives": 1,
              "block_len_days": 7,
              "n_valid_draws": 0,
              "pr_auc_ci95": [
                null,
                null
              ],
              "delta_pr_auc_vs_wind_ci95": [
                null,
                null
              ],
              "brier_ci95": [
                null,
                null
              ],
              "delta_brier_vs_wind_ci95": [
                null,
                null
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.03157,
                "alerts_fired": 0,
                "alerts_per_year": 0.0,
                "tp_days": 0,
                "fp_days": 0,
                "fn_days": 1,
                "tn_days": 303,
                "false_alarms_per_year": 0.0,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 0.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.03157,
                "alerts_fired": 0,
                "alerts_per_year": 0.0,
                "tp_days": 0,
                "fp_days": 0,
                "fn_days": 1,
                "tn_days": 303,
                "false_alarms_per_year": 0.0,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 0.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 0,
                "fp_days": 8,
                "fn_days": 1,
                "tn_days": 295,
                "false_alarms_per_year": 9.6,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 0,
                "fp_days": 21,
                "fn_days": 1,
                "tn_days": 282,
                "false_alarms_per_year": 25.2,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              }
            }
          },
          "BASE_WIND": {
            "label": "Simple Wind-Only Rule (GFS 48h Gust)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.0357,
            "roc_auc": 0.9158,
            "brier": 0.00551,
            "brier_skill_vs_clim": -0.6525,
            "brier_skill_vs_wind": 0.0,
            "bootstrap_95ci": {
              "insufficient_positives": true,
              "n_positives": 1,
              "block_len_days": 7,
              "n_valid_draws": 0,
              "pr_auc_ci95": [
                null,
                null
              ],
              "delta_pr_auc_vs_wind_ci95": [
                null,
                null
              ],
              "brier_ci95": [
                null,
                null
              ],
              "delta_brier_vs_wind_ci95": [
                null,
                null
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 52.6,
                "alerts_fired": 11,
                "alerts_per_year": 13.2,
                "tp_days": 0,
                "fp_days": 11,
                "fn_days": 1,
                "tn_days": 292,
                "false_alarms_per_year": 13.2,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 42.60041,
                "alerts_fired": 32,
                "alerts_per_year": 38.4,
                "tp_days": 1,
                "fp_days": 31,
                "fn_days": 0,
                "tn_days": 272,
                "false_alarms_per_year": 37.2,
                "precision": 0.0312,
                "recall_days": 1.0,
                "f1_days": 0.0606,
                "false_alarm_ratio": 0.9688,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 0,
                "fp_days": 8,
                "fn_days": 1,
                "tn_days": 295,
                "false_alarms_per_year": 9.6,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 0,
                "fp_days": 21,
                "fn_days": 1,
                "tn_days": 282,
                "false_alarms_per_year": 25.2,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              }
            }
          },
          "MODEL_SEVERITY": {
            "label": "Physics Severity Ridge (GFS+ICON+CAPE+API, 48h)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.1,
            "roc_auc": 0.9703,
            "brier": 0.00546,
            "brier_skill_vs_clim": -0.6382,
            "brier_skill_vs_wind": 0.0086,
            "bootstrap_95ci": {
              "insufficient_positives": true,
              "n_positives": 1,
              "block_len_days": 7,
              "n_valid_draws": 0,
              "pr_auc_ci95": [
                null,
                null
              ],
              "delta_pr_auc_vs_wind_ci95": [
                null,
                null
              ],
              "brier_ci95": [
                null,
                null
              ],
              "delta_brier_vs_wind_ci95": [
                null,
                null
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.5016,
                "alerts_fired": 11,
                "alerts_per_year": 13.2,
                "tp_days": 1,
                "fp_days": 10,
                "fn_days": 0,
                "tn_days": 293,
                "false_alarms_per_year": 12.0,
                "precision": 0.0909,
                "recall_days": 1.0,
                "f1_days": 0.1667,
                "false_alarm_ratio": 0.9091,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.12035,
                "alerts_fired": 32,
                "alerts_per_year": 38.4,
                "tp_days": 1,
                "fp_days": 31,
                "fn_days": 0,
                "tn_days": 272,
                "false_alarms_per_year": 37.2,
                "precision": 0.0312,
                "recall_days": 1.0,
                "f1_days": 0.0606,
                "false_alarm_ratio": 0.9688,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 0,
                "fp_days": 8,
                "fn_days": 1,
                "tn_days": 295,
                "false_alarms_per_year": 9.6,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 1,
                "fp_days": 20,
                "fn_days": 0,
                "tn_days": 283,
                "false_alarms_per_year": 24.0,
                "precision": 0.0476,
                "recall_days": 1.0,
                "f1_days": 0.0909,
                "false_alarm_ratio": 0.9524,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            }
          },
          "MODEL_SEVERITY_SOIL": {
            "label": "Ablation: Ridge + True ERA5 Soil (48h)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.0909,
            "roc_auc": 0.967,
            "brier": 0.00432,
            "brier_skill_vs_clim": -0.2955,
            "brier_skill_vs_wind": 0.216,
            "bootstrap_95ci": {
              "insufficient_positives": true,
              "n_positives": 1,
              "block_len_days": 7,
              "n_valid_draws": 0,
              "pr_auc_ci95": [
                null,
                null
              ],
              "delta_pr_auc_vs_wind_ci95": [
                null,
                null
              ],
              "brier_ci95": [
                null,
                null
              ],
              "delta_brier_vs_wind_ci95": [
                null,
                null
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.5748,
                "alerts_fired": 12,
                "alerts_per_year": 14.4,
                "tp_days": 1,
                "fp_days": 11,
                "fn_days": 0,
                "tn_days": 292,
                "false_alarms_per_year": 13.2,
                "precision": 0.0833,
                "recall_days": 1.0,
                "f1_days": 0.1538,
                "false_alarm_ratio": 0.9167,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.20015,
                "alerts_fired": 25,
                "alerts_per_year": 30.0,
                "tp_days": 1,
                "fp_days": 24,
                "fn_days": 0,
                "tn_days": 279,
                "false_alarms_per_year": 28.8,
                "precision": 0.04,
                "recall_days": 1.0,
                "f1_days": 0.0769,
                "false_alarm_ratio": 0.96,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 0,
                "fp_days": 8,
                "fn_days": 1,
                "tn_days": 295,
                "false_alarms_per_year": 9.6,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 1,
                "fp_days": 20,
                "fn_days": 0,
                "tn_days": 283,
                "false_alarms_per_year": 24.0,
                "precision": 0.0476,
                "recall_days": 1.0,
                "f1_days": 0.0909,
                "false_alarm_ratio": 0.9524,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            }
          },
          "MODEL_LOGREG": {
            "label": "L2 Logistic Regression (GFS+ICON+CAPE+API, 48h)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.125,
            "roc_auc": 0.9769,
            "brier": 0.00504,
            "brier_skill_vs_clim": -0.5131,
            "brier_skill_vs_wind": 0.0843,
            "bootstrap_95ci": {
              "insufficient_positives": true,
              "n_positives": 1,
              "block_len_days": 7,
              "n_valid_draws": 0,
              "pr_auc_ci95": [
                null,
                null
              ],
              "delta_pr_auc_vs_wind_ci95": [
                null,
                null
              ],
              "brier_ci95": [
                null,
                null
              ],
              "delta_brier_vs_wind_ci95": [
                null,
                null
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.10846,
                "alerts_fired": 9,
                "alerts_per_year": 10.8,
                "tp_days": 1,
                "fp_days": 8,
                "fn_days": 0,
                "tn_days": 295,
                "false_alarms_per_year": 9.6,
                "precision": 0.1111,
                "recall_days": 1.0,
                "f1_days": 0.2,
                "false_alarm_ratio": 0.8889,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.0458,
                "alerts_fired": 25,
                "alerts_per_year": 30.0,
                "tp_days": 1,
                "fp_days": 24,
                "fn_days": 0,
                "tn_days": 279,
                "false_alarms_per_year": 28.8,
                "precision": 0.04,
                "recall_days": 1.0,
                "f1_days": 0.0769,
                "false_alarm_ratio": 0.96,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 1,
                "fp_days": 7,
                "fn_days": 0,
                "tn_days": 296,
                "false_alarms_per_year": 8.4,
                "precision": 0.125,
                "recall_days": 1.0,
                "f1_days": 0.2222,
                "false_alarm_ratio": 0.875,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 1,
                "fp_days": 20,
                "fn_days": 0,
                "tn_days": 283,
                "false_alarms_per_year": 24.0,
                "precision": 0.0476,
                "recall_days": 1.0,
                "f1_days": 0.0909,
                "false_alarm_ratio": 0.9524,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            }
          },
          "MODEL_HGB": {
            "label": "Shallow Gradient Boosting (GFS+ICON+CAPE+API, 48h)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.0526,
            "roc_auc": 0.9406,
            "brier": 0.0047,
            "brier_skill_vs_clim": -0.4109,
            "brier_skill_vs_wind": 0.1462,
            "bootstrap_95ci": {
              "insufficient_positives": true,
              "n_positives": 1,
              "block_len_days": 7,
              "n_valid_draws": 0,
              "pr_auc_ci95": [
                null,
                null
              ],
              "delta_pr_auc_vs_wind_ci95": [
                null,
                null
              ],
              "brier_ci95": [
                null,
                null
              ],
              "delta_brier_vs_wind_ci95": [
                null,
                null
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.43511,
                "alerts_fired": 15,
                "alerts_per_year": 18.0,
                "tp_days": 0,
                "fp_days": 15,
                "fn_days": 1,
                "tn_days": 288,
                "false_alarms_per_year": 18.0,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.1078,
                "alerts_fired": 28,
                "alerts_per_year": 33.6,
                "tp_days": 1,
                "fp_days": 27,
                "fn_days": 0,
                "tn_days": 276,
                "false_alarms_per_year": 32.4,
                "precision": 0.0357,
                "recall_days": 1.0,
                "f1_days": 0.069,
                "false_alarm_ratio": 0.9643,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 0,
                "fp_days": 8,
                "fn_days": 1,
                "tn_days": 295,
                "false_alarms_per_year": 9.6,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 1,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 1,
                "fp_days": 20,
                "fn_days": 0,
                "tn_days": 283,
                "false_alarms_per_year": 24.0,
                "precision": 0.0476,
                "recall_days": 1.0,
                "f1_days": 0.0909,
                "false_alarm_ratio": 0.9524,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            }
          }
        },
        "test_2026_geo_sensitivity": {
          "core5_med": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.0357,
              "roc_auc": 0.9158,
              "brier": 0.00551,
              "brier_skill_vs_clim": -0.6525,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 52.6,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 0,
                  "fp_days": 11,
                  "fn_days": 1,
                  "tn_days": 292,
                  "false_alarms_per_year": 13.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 42.60041,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 1,
                  "fp_days": 31,
                  "fn_days": 0,
                  "tn_days": 272,
                  "false_alarms_per_year": 37.2,
                  "precision": 0.0312,
                  "recall_days": 1.0,
                  "f1_days": 0.0606,
                  "false_alarm_ratio": 0.9688,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 0,
                  "fp_days": 21,
                  "fn_days": 1,
                  "tn_days": 282,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1,
              "roc_auc": 0.9703,
              "brier": 0.00546,
              "brier_skill_vs_clim": -0.6382,
              "brier_skill_vs_wind": 0.0086,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5016,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 1,
                  "fp_days": 10,
                  "fn_days": 0,
                  "tn_days": 293,
                  "false_alarms_per_year": 12.0,
                  "precision": 0.0909,
                  "recall_days": 1.0,
                  "f1_days": 0.1667,
                  "false_alarm_ratio": 0.9091,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.12035,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 1,
                  "fp_days": 31,
                  "fn_days": 0,
                  "tn_days": 272,
                  "false_alarms_per_year": 37.2,
                  "precision": 0.0312,
                  "recall_days": 1.0,
                  "f1_days": 0.0606,
                  "false_alarm_ratio": 0.9688,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "excl1_med": {
            "n_positive_days": 0,
            "n_episodes": 0,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 0,
              "n_episodes": 0,
              "pr_auc": 0.0,
              "roc_auc": 0.5,
              "brier": 0.00255,
              "brier_skill_vs_clim": -20.565,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 0,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 52.6,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 0,
                  "fp_days": 11,
                  "fn_days": 0,
                  "tn_days": 293,
                  "false_alarms_per_year": 13.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 42.60041,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 0,
                  "fp_days": 32,
                  "fn_days": 0,
                  "tn_days": 272,
                  "false_alarms_per_year": 38.4,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 0,
                  "tn_days": 296,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 0,
                  "fp_days": 21,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 0,
              "n_episodes": 0,
              "pr_auc": 0.0,
              "roc_auc": 0.5,
              "brier": 0.00295,
              "brier_skill_vs_clim": -23.98,
              "brier_skill_vs_wind": -0.1584,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 0,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5016,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 0,
                  "fp_days": 11,
                  "fn_days": 0,
                  "tn_days": 293,
                  "false_alarms_per_year": 13.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.12035,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 0,
                  "fp_days": 32,
                  "fn_days": 0,
                  "tn_days": 272,
                  "false_alarms_per_year": 38.4,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 0,
                  "tn_days": 296,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 0,
                  "fp_days": 21,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              }
            }
          },
          "all10_med": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.0357,
              "roc_auc": 0.9158,
              "brier": 0.00551,
              "brier_skill_vs_clim": -0.6525,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 52.6,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 0,
                  "fp_days": 11,
                  "fn_days": 1,
                  "tn_days": 292,
                  "false_alarms_per_year": 13.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 42.60041,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 1,
                  "fp_days": 31,
                  "fn_days": 0,
                  "tn_days": 272,
                  "false_alarms_per_year": 37.2,
                  "precision": 0.0312,
                  "recall_days": 1.0,
                  "f1_days": 0.0606,
                  "false_alarm_ratio": 0.9688,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 0,
                  "fp_days": 21,
                  "fn_days": 1,
                  "tn_days": 282,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1,
              "roc_auc": 0.9703,
              "brier": 0.00546,
              "brier_skill_vs_clim": -0.6382,
              "brier_skill_vs_wind": 0.0086,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5016,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 1,
                  "fp_days": 10,
                  "fn_days": 0,
                  "tn_days": 293,
                  "false_alarms_per_year": 12.0,
                  "precision": 0.0909,
                  "recall_days": 1.0,
                  "f1_days": 0.1667,
                  "false_alarm_ratio": 0.9091,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.12035,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 1,
                  "fp_days": 31,
                  "fn_days": 0,
                  "tn_days": 272,
                  "false_alarms_per_year": 37.2,
                  "precision": 0.0312,
                  "recall_days": 1.0,
                  "f1_days": 0.0606,
                  "false_alarm_ratio": 0.9688,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "ibge26_med": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.0357,
              "roc_auc": 0.9158,
              "brier": 0.00551,
              "brier_skill_vs_clim": -0.6525,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 52.6,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 0,
                  "fp_days": 11,
                  "fn_days": 1,
                  "tn_days": 292,
                  "false_alarms_per_year": 13.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 42.60041,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 1,
                  "fp_days": 31,
                  "fn_days": 0,
                  "tn_days": 272,
                  "false_alarms_per_year": 37.2,
                  "precision": 0.0312,
                  "recall_days": 1.0,
                  "f1_days": 0.0606,
                  "false_alarm_ratio": 0.9688,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 0,
                  "fp_days": 21,
                  "fn_days": 1,
                  "tn_days": 282,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1,
              "roc_auc": 0.9703,
              "brier": 0.00546,
              "brier_skill_vs_clim": -0.6382,
              "brier_skill_vs_wind": 0.0086,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5016,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 1,
                  "fp_days": 10,
                  "fn_days": 0,
                  "tn_days": 293,
                  "false_alarms_per_year": 12.0,
                  "precision": 0.0909,
                  "recall_days": 1.0,
                  "f1_days": 0.1667,
                  "false_alarm_ratio": 0.9091,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.12035,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 1,
                  "fp_days": 31,
                  "fn_days": 0,
                  "tn_days": 272,
                  "false_alarms_per_year": 37.2,
                  "precision": 0.0312,
                  "recall_days": 1.0,
                  "f1_days": 0.0606,
                  "false_alarm_ratio": 0.9688,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "core5_elev_15k": {
            "n_positive_days": 22,
            "n_episodes": 21,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 22,
              "n_episodes": 21,
              "pr_auc": 0.15,
              "roc_auc": 0.5845,
              "brier": 0.06852,
              "brier_skill_vs_clim": 0.0316,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 22,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0641,
                  0.2861
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0433,
                  0.0939
                ],
                "delta_brier_vs_wind_ci95": [
                  0.0,
                  0.0
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 52.6,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 1,
                  "fp_days": 10,
                  "fn_days": 21,
                  "tn_days": 272,
                  "false_alarms_per_year": 12.0,
                  "precision": 0.0909,
                  "recall_days": 0.0455,
                  "f1_days": 0.0606,
                  "false_alarm_ratio": 0.9091,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0476
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 42.60041,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 4,
                  "fp_days": 28,
                  "fn_days": 18,
                  "tn_days": 254,
                  "false_alarms_per_year": 33.6,
                  "precision": 0.125,
                  "recall_days": 0.1818,
                  "f1_days": 0.1481,
                  "false_alarm_ratio": 0.875,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.1905
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 1,
                  "fp_days": 7,
                  "fn_days": 21,
                  "tn_days": 275,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.125,
                  "recall_days": 0.0455,
                  "f1_days": 0.0667,
                  "false_alarm_ratio": 0.875,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0476
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 2,
                  "fp_days": 19,
                  "fn_days": 20,
                  "tn_days": 263,
                  "false_alarms_per_year": 22.8,
                  "precision": 0.0952,
                  "recall_days": 0.0909,
                  "f1_days": 0.093,
                  "false_alarm_ratio": 0.9048,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.0952
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 22,
              "n_episodes": 21,
              "pr_auc": 0.1433,
              "roc_auc": 0.6206,
              "brier": 0.06989,
              "brier_skill_vs_clim": 0.0122,
              "brier_skill_vs_wind": -0.02,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 22,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0733,
                  0.2855
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  -0.0739,
                  0.0622
                ],
                "brier_ci95": [
                  0.0456,
                  0.0944
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0015,
                  0.0055
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5016,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 3,
                  "fp_days": 8,
                  "fn_days": 19,
                  "tn_days": 274,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.2727,
                  "recall_days": 0.1364,
                  "f1_days": 0.1818,
                  "false_alarm_ratio": 0.7273,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 3,
                  "episodes_caught_any_day": 3,
                  "episode_onset_recall": 0.1429
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.12035,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 5,
                  "fp_days": 27,
                  "fn_days": 17,
                  "tn_days": 255,
                  "false_alarms_per_year": 32.4,
                  "precision": 0.1562,
                  "recall_days": 0.2273,
                  "f1_days": 0.1852,
                  "false_alarm_ratio": 0.8438,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 5,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.2381
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 20,
                  "tn_days": 276,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0909,
                  "f1_days": 0.1333,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.0952
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 5,
                  "fp_days": 16,
                  "fn_days": 17,
                  "tn_days": 266,
                  "false_alarms_per_year": 19.2,
                  "precision": 0.2381,
                  "recall_days": 0.2273,
                  "f1_days": 0.2326,
                  "false_alarm_ratio": 0.7619,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 5,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.2381
                }
              }
            }
          },
          "core5_elev_10k": {
            "n_positive_days": 44,
            "n_episodes": 34,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 44,
              "n_episodes": 34,
              "pr_auc": 0.2127,
              "roc_auc": 0.6074,
              "brier": 0.13847,
              "brier_skill_vs_clim": 0.0203,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 44,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.1257,
                  0.3363
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0962,
                  0.1852
                ],
                "delta_brier_vs_wind_ci95": [
                  0.0,
                  0.0
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 52.6,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 1,
                  "fp_days": 10,
                  "fn_days": 43,
                  "tn_days": 250,
                  "false_alarms_per_year": 12.0,
                  "precision": 0.0909,
                  "recall_days": 0.0227,
                  "f1_days": 0.0364,
                  "false_alarm_ratio": 0.9091,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 42.60041,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 6,
                  "fp_days": 26,
                  "fn_days": 38,
                  "tn_days": 234,
                  "false_alarms_per_year": 31.2,
                  "precision": 0.1875,
                  "recall_days": 0.1364,
                  "f1_days": 0.1579,
                  "false_alarm_ratio": 0.8125,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.1176
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 1,
                  "fp_days": 7,
                  "fn_days": 43,
                  "tn_days": 253,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.125,
                  "recall_days": 0.0227,
                  "f1_days": 0.0385,
                  "false_alarm_ratio": 0.875,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 3,
                  "fp_days": 18,
                  "fn_days": 41,
                  "tn_days": 242,
                  "false_alarms_per_year": 21.6,
                  "precision": 0.1429,
                  "recall_days": 0.0682,
                  "f1_days": 0.0923,
                  "false_alarm_ratio": 0.8571,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 3,
                  "episode_onset_recall": 0.0588
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 44,
              "n_episodes": 34,
              "pr_auc": 0.2491,
              "roc_auc": 0.6869,
              "brier": 0.13896,
              "brier_skill_vs_clim": 0.0169,
              "brier_skill_vs_wind": -0.0035,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 44,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.1632,
                  0.3743
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  -0.0176,
                  0.1004
                ],
                "brier_ci95": [
                  0.0963,
                  0.1853
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0024,
                  0.0048
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5016,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 3,
                  "fp_days": 8,
                  "fn_days": 41,
                  "tn_days": 252,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.2727,
                  "recall_days": 0.0682,
                  "f1_days": 0.1091,
                  "false_alarm_ratio": 0.7273,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 3,
                  "episode_onset_recall": 0.0588
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.12035,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 9,
                  "fp_days": 23,
                  "fn_days": 35,
                  "tn_days": 237,
                  "false_alarms_per_year": 27.6,
                  "precision": 0.2812,
                  "recall_days": 0.2045,
                  "f1_days": 0.2368,
                  "false_alarm_ratio": 0.7188,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 7,
                  "episodes_caught_any_day": 8,
                  "episode_onset_recall": 0.2059
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 42,
                  "tn_days": 254,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0455,
                  "f1_days": 0.0769,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.0294
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 6,
                  "fp_days": 15,
                  "fn_days": 38,
                  "tn_days": 245,
                  "false_alarms_per_year": 18.0,
                  "precision": 0.2857,
                  "recall_days": 0.1364,
                  "f1_days": 0.1846,
                  "false_alarm_ratio": 0.7143,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.1176
                }
              }
            }
          },
          "ibge26_elev_15k": {
            "n_positive_days": 26,
            "n_episodes": 23,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 26,
              "n_episodes": 23,
              "pr_auc": 0.1999,
              "roc_auc": 0.6333,
              "brier": 0.0797,
              "brier_skill_vs_clim": 0.0473,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 26,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0971,
                  0.3634
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0496,
                  0.1116
                ],
                "delta_brier_vs_wind_ci95": [
                  0.0,
                  0.0
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 52.6,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 2,
                  "fp_days": 9,
                  "fn_days": 24,
                  "tn_days": 269,
                  "false_alarms_per_year": 10.8,
                  "precision": 0.1818,
                  "recall_days": 0.0769,
                  "f1_days": 0.1081,
                  "false_alarm_ratio": 0.8182,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.087
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 42.60041,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 6,
                  "fp_days": 26,
                  "fn_days": 20,
                  "tn_days": 252,
                  "false_alarms_per_year": 31.2,
                  "precision": 0.1875,
                  "recall_days": 0.2308,
                  "f1_days": 0.2069,
                  "false_alarm_ratio": 0.8125,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 5,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.2174
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 24,
                  "tn_days": 272,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0769,
                  "f1_days": 0.1176,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.087
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 3,
                  "fp_days": 18,
                  "fn_days": 23,
                  "tn_days": 260,
                  "false_alarms_per_year": 21.6,
                  "precision": 0.1429,
                  "recall_days": 0.1154,
                  "f1_days": 0.1277,
                  "false_alarm_ratio": 0.8571,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 3,
                  "episodes_caught_any_day": 3,
                  "episode_onset_recall": 0.1304
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 26,
              "n_episodes": 23,
              "pr_auc": 0.1951,
              "roc_auc": 0.6496,
              "brier": 0.08136,
              "brier_skill_vs_clim": 0.0274,
              "brier_skill_vs_wind": -0.0209,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 26,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0991,
                  0.3577
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  -0.0742,
                  0.0664
                ],
                "brier_ci95": [
                  0.0519,
                  0.1121
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0011,
                  0.0058
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5016,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 4,
                  "fp_days": 7,
                  "fn_days": 22,
                  "tn_days": 271,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.3636,
                  "recall_days": 0.1538,
                  "f1_days": 0.2162,
                  "false_alarm_ratio": 0.6364,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.1739
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.12035,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 8,
                  "fp_days": 24,
                  "fn_days": 18,
                  "tn_days": 254,
                  "false_alarms_per_year": 28.8,
                  "precision": 0.25,
                  "recall_days": 0.3077,
                  "f1_days": 0.2759,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 7,
                  "episodes_caught_any_day": 7,
                  "episode_onset_recall": 0.3043
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 24,
                  "tn_days": 272,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0769,
                  "f1_days": 0.1176,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.087
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 7,
                  "fp_days": 14,
                  "fn_days": 19,
                  "tn_days": 264,
                  "false_alarms_per_year": 16.8,
                  "precision": 0.3333,
                  "recall_days": 0.2692,
                  "f1_days": 0.2979,
                  "false_alarm_ratio": 0.6667,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 6,
                  "episodes_caught_any_day": 6,
                  "episode_onset_recall": 0.2609
                }
              }
            }
          }
        }
      },
      "elev_24h": {
        "lead_days": 1,
        "lead_hours": 24,
        "target_col": "y_elev_core5",
        "target_name": "PLAIN_15K_CHI",
        "train_window": "2024-01-20..2025-12-31",
        "test_window": "2026-01-01..2026-10-31",
        "selected_hyperparams_from_train_cv": {
          "ridge_alpha": 300.0,
          "ridge_soil_alpha": 300.0,
          "logreg_alpha": 20.0
        },
        "train_oof": {
          "BASE_CLIM": {
            "label": "Seasonal Climatology (No Weather)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.1568,
            "roc_auc": 0.6197,
            "brier": 0.09542,
            "brier_skill_vs_clim": 0.0,
            "brier_skill_vs_wind": -0.081,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 77,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.1097,
                0.2195
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.2792,
                -0.0255
              ],
              "brier_ci95": [
                0.0733,
                0.1201
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0003,
                0.016
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.15057,
                "alerts_fired": 57,
                "alerts_per_year": 29.2,
                "tp_days": 12,
                "fp_days": 45,
                "fn_days": 65,
                "tn_days": 590,
                "false_alarms_per_year": 23.1,
                "precision": 0.2105,
                "recall_days": 0.1558,
                "f1_days": 0.1791,
                "false_alarm_ratio": 0.7895,
                "episodes_total": 54,
                "episodes_caught_at_onset": 8,
                "episodes_caught_any_day": 8,
                "episode_onset_recall": 0.1481
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.15057,
                "alerts_fired": 57,
                "alerts_per_year": 29.2,
                "tp_days": 12,
                "fp_days": 45,
                "fn_days": 65,
                "tn_days": 590,
                "false_alarms_per_year": 23.1,
                "precision": 0.2105,
                "recall_days": 0.1558,
                "f1_days": 0.1791,
                "false_alarm_ratio": 0.7895,
                "episodes_total": 54,
                "episodes_caught_at_onset": 8,
                "episodes_caught_any_day": 8,
                "episode_onset_recall": 0.1481
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 1,
                "fp_days": 18,
                "fn_days": 76,
                "tn_days": 617,
                "false_alarms_per_year": 9.2,
                "precision": 0.0526,
                "recall_days": 0.013,
                "f1_days": 0.0208,
                "false_alarm_ratio": 0.9474,
                "episodes_total": 54,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 0.0185
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 12,
                "fp_days": 37,
                "fn_days": 65,
                "tn_days": 598,
                "false_alarms_per_year": 19.0,
                "precision": 0.2449,
                "recall_days": 0.1558,
                "f1_days": 0.1905,
                "false_alarm_ratio": 0.7551,
                "episodes_total": 54,
                "episodes_caught_at_onset": 8,
                "episodes_caught_any_day": 8,
                "episode_onset_recall": 0.1481
              }
            }
          },
          "BASE_WIND": {
            "label": "Simple Wind-Only Rule (GFS 24h Gust)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.298,
            "roc_auc": 0.6348,
            "brier": 0.08827,
            "brier_skill_vs_clim": 0.0749,
            "brier_skill_vs_wind": 0.0,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 77,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.1945,
                0.4294
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0,
                0.0
              ],
              "brier_ci95": [
                0.0683,
                0.1099
              ],
              "delta_brier_vs_wind_ci95": [
                0.0,
                0.0
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 50.98727,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 10,
                "fp_days": 10,
                "fn_days": 67,
                "tn_days": 625,
                "false_alarms_per_year": 5.1,
                "precision": 0.5,
                "recall_days": 0.1299,
                "f1_days": 0.2062,
                "false_alarm_ratio": 0.5,
                "episodes_total": 54,
                "episodes_caught_at_onset": 7,
                "episodes_caught_any_day": 8,
                "episode_onset_recall": 0.1296
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 41.53388,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 20,
                "fp_days": 29,
                "fn_days": 57,
                "tn_days": 606,
                "false_alarms_per_year": 14.9,
                "precision": 0.4082,
                "recall_days": 0.2597,
                "f1_days": 0.3175,
                "false_alarm_ratio": 0.5918,
                "episodes_total": 54,
                "episodes_caught_at_onset": 12,
                "episodes_caught_any_day": 14,
                "episode_onset_recall": 0.2222
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 10,
                "fp_days": 9,
                "fn_days": 67,
                "tn_days": 626,
                "false_alarms_per_year": 4.6,
                "precision": 0.5263,
                "recall_days": 0.1299,
                "f1_days": 0.2083,
                "false_alarm_ratio": 0.4737,
                "episodes_total": 54,
                "episodes_caught_at_onset": 7,
                "episodes_caught_any_day": 8,
                "episode_onset_recall": 0.1296
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 20,
                "fp_days": 29,
                "fn_days": 57,
                "tn_days": 606,
                "false_alarms_per_year": 14.9,
                "precision": 0.4082,
                "recall_days": 0.2597,
                "f1_days": 0.3175,
                "false_alarm_ratio": 0.5918,
                "episodes_total": 54,
                "episodes_caught_at_onset": 12,
                "episodes_caught_any_day": 14,
                "episode_onset_recall": 0.2222
              }
            }
          },
          "MODEL_SEVERITY": {
            "label": "Physics Severity Ridge (GFS+ICON+CAPE+API, 24h)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.3802,
            "roc_auc": 0.7832,
            "brier": 0.08403,
            "brier_skill_vs_clim": 0.1193,
            "brier_skill_vs_wind": 0.048,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 77,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.2764,
                0.5061
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0198,
                0.1464
              ],
              "brier_ci95": [
                0.065,
                0.1043
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0098,
                0.0008
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.5526,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 10,
                "fp_days": 10,
                "fn_days": 67,
                "tn_days": 625,
                "false_alarms_per_year": 5.1,
                "precision": 0.5,
                "recall_days": 0.1299,
                "f1_days": 0.2062,
                "false_alarm_ratio": 0.5,
                "episodes_total": 54,
                "episodes_caught_at_onset": 7,
                "episodes_caught_any_day": 9,
                "episode_onset_recall": 0.1296
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.11872,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 22,
                "fp_days": 27,
                "fn_days": 55,
                "tn_days": 608,
                "false_alarms_per_year": 13.9,
                "precision": 0.449,
                "recall_days": 0.2857,
                "f1_days": 0.3492,
                "false_alarm_ratio": 0.551,
                "episodes_total": 54,
                "episodes_caught_at_onset": 15,
                "episodes_caught_any_day": 18,
                "episode_onset_recall": 0.2778
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 10,
                "fp_days": 9,
                "fn_days": 67,
                "tn_days": 626,
                "false_alarms_per_year": 4.6,
                "precision": 0.5263,
                "recall_days": 0.1299,
                "f1_days": 0.2083,
                "false_alarm_ratio": 0.4737,
                "episodes_total": 54,
                "episodes_caught_at_onset": 7,
                "episodes_caught_any_day": 9,
                "episode_onset_recall": 0.1296
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 22,
                "fp_days": 27,
                "fn_days": 55,
                "tn_days": 608,
                "false_alarms_per_year": 13.9,
                "precision": 0.449,
                "recall_days": 0.2857,
                "f1_days": 0.3492,
                "false_alarm_ratio": 0.551,
                "episodes_total": 54,
                "episodes_caught_at_onset": 15,
                "episodes_caught_any_day": 18,
                "episode_onset_recall": 0.2778
              }
            }
          },
          "MODEL_SEVERITY_SOIL": {
            "label": "Ablation: Ridge + True ERA5 Soil (24h)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.3807,
            "roc_auc": 0.7823,
            "brier": 0.08408,
            "brier_skill_vs_clim": 0.1188,
            "brier_skill_vs_wind": 0.0475,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 77,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.2779,
                0.5062
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0193,
                0.1463
              ],
              "brier_ci95": [
                0.0651,
                0.1043
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0096,
                0.0008
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.54466,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 10,
                "fp_days": 10,
                "fn_days": 67,
                "tn_days": 625,
                "false_alarms_per_year": 5.1,
                "precision": 0.5,
                "recall_days": 0.1299,
                "f1_days": 0.2062,
                "false_alarm_ratio": 0.5,
                "episodes_total": 54,
                "episodes_caught_at_onset": 7,
                "episodes_caught_any_day": 9,
                "episode_onset_recall": 0.1296
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.14098,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 21,
                "fp_days": 28,
                "fn_days": 56,
                "tn_days": 607,
                "false_alarms_per_year": 14.4,
                "precision": 0.4286,
                "recall_days": 0.2727,
                "f1_days": 0.3333,
                "false_alarm_ratio": 0.5714,
                "episodes_total": 54,
                "episodes_caught_at_onset": 14,
                "episodes_caught_any_day": 17,
                "episode_onset_recall": 0.2593
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 10,
                "fp_days": 9,
                "fn_days": 67,
                "tn_days": 626,
                "false_alarms_per_year": 4.6,
                "precision": 0.5263,
                "recall_days": 0.1299,
                "f1_days": 0.2083,
                "false_alarm_ratio": 0.4737,
                "episodes_total": 54,
                "episodes_caught_at_onset": 7,
                "episodes_caught_any_day": 9,
                "episode_onset_recall": 0.1296
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 21,
                "fp_days": 28,
                "fn_days": 56,
                "tn_days": 607,
                "false_alarms_per_year": 14.4,
                "precision": 0.4286,
                "recall_days": 0.2727,
                "f1_days": 0.3333,
                "false_alarm_ratio": 0.5714,
                "episodes_total": 54,
                "episodes_caught_at_onset": 14,
                "episodes_caught_any_day": 17,
                "episode_onset_recall": 0.2593
              }
            }
          },
          "MODEL_LOGREG": {
            "label": "L2 Logistic Regression (GFS+ICON+CAPE+API, 24h)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.3669,
            "roc_auc": 0.8009,
            "brier": 0.08529,
            "brier_skill_vs_clim": 0.1061,
            "brier_skill_vs_wind": 0.0337,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 77,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.2713,
                0.4907
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0099,
                0.1573
              ],
              "brier_ci95": [
                0.0663,
                0.1039
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0104,
                0.0033
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.56183,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 8,
                "fp_days": 12,
                "fn_days": 69,
                "tn_days": 623,
                "false_alarms_per_year": 6.2,
                "precision": 0.4,
                "recall_days": 0.1039,
                "f1_days": 0.1649,
                "false_alarm_ratio": 0.6,
                "episodes_total": 54,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 7,
                "episode_onset_recall": 0.0926
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.30464,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 22,
                "fp_days": 27,
                "fn_days": 55,
                "tn_days": 608,
                "false_alarms_per_year": 13.9,
                "precision": 0.449,
                "recall_days": 0.2857,
                "f1_days": 0.3492,
                "false_alarm_ratio": 0.551,
                "episodes_total": 54,
                "episodes_caught_at_onset": 15,
                "episodes_caught_any_day": 18,
                "episode_onset_recall": 0.2778
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 7,
                "fp_days": 12,
                "fn_days": 70,
                "tn_days": 623,
                "false_alarms_per_year": 6.2,
                "precision": 0.3684,
                "recall_days": 0.0909,
                "f1_days": 0.1458,
                "false_alarm_ratio": 0.6316,
                "episodes_total": 54,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 6,
                "episode_onset_recall": 0.0741
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 22,
                "fp_days": 27,
                "fn_days": 55,
                "tn_days": 608,
                "false_alarms_per_year": 13.9,
                "precision": 0.449,
                "recall_days": 0.2857,
                "f1_days": 0.3492,
                "false_alarm_ratio": 0.551,
                "episodes_total": 54,
                "episodes_caught_at_onset": 15,
                "episodes_caught_any_day": 18,
                "episode_onset_recall": 0.2778
              }
            }
          },
          "MODEL_HGB": {
            "label": "Shallow Gradient Boosting (GFS+ICON+CAPE+API, 24h)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.3246,
            "roc_auc": 0.7938,
            "brier": 0.08661,
            "brier_skill_vs_clim": 0.0924,
            "brier_skill_vs_wind": 0.0188,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 77,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.2435,
                0.4579
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0606,
                0.1407
              ],
              "brier_ci95": [
                0.0675,
                0.1077
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0084,
                0.005
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.55758,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 11,
                "fp_days": 9,
                "fn_days": 66,
                "tn_days": 626,
                "false_alarms_per_year": 4.6,
                "precision": 0.55,
                "recall_days": 0.1429,
                "f1_days": 0.2268,
                "false_alarm_ratio": 0.45,
                "episodes_total": 54,
                "episodes_caught_at_onset": 9,
                "episodes_caught_any_day": 11,
                "episode_onset_recall": 0.1667
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.12774,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 19,
                "fp_days": 30,
                "fn_days": 58,
                "tn_days": 605,
                "false_alarms_per_year": 15.4,
                "precision": 0.3878,
                "recall_days": 0.2468,
                "f1_days": 0.3016,
                "false_alarm_ratio": 0.6122,
                "episodes_total": 54,
                "episodes_caught_at_onset": 15,
                "episodes_caught_any_day": 16,
                "episode_onset_recall": 0.2778
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 11,
                "fp_days": 8,
                "fn_days": 66,
                "tn_days": 627,
                "false_alarms_per_year": 4.1,
                "precision": 0.5789,
                "recall_days": 0.1429,
                "f1_days": 0.2292,
                "false_alarm_ratio": 0.4211,
                "episodes_total": 54,
                "episodes_caught_at_onset": 9,
                "episodes_caught_any_day": 11,
                "episode_onset_recall": 0.1667
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 19,
                "fp_days": 30,
                "fn_days": 58,
                "tn_days": 605,
                "false_alarms_per_year": 15.4,
                "precision": 0.3878,
                "recall_days": 0.2468,
                "f1_days": 0.3016,
                "false_alarm_ratio": 0.6122,
                "episodes_total": 54,
                "episodes_caught_at_onset": 15,
                "episodes_caught_any_day": 16,
                "episode_onset_recall": 0.2778
              }
            }
          }
        },
        "test_2026": {
          "BASE_CLIM": {
            "label": "Seasonal Climatology (No Weather)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.1017,
            "roc_auc": 0.6364,
            "brier": 0.06656,
            "brier_skill_vs_clim": 0.0,
            "brier_skill_vs_wind": 0.0519,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 22,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.0631,
                0.1552
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.1947,
                0.0339
              ],
              "brier_ci95": [
                0.0449,
                0.0882
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0128,
                0.005
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.15057,
                "alerts_fired": 28,
                "alerts_per_year": 33.6,
                "tp_days": 1,
                "fp_days": 27,
                "fn_days": 21,
                "tn_days": 255,
                "false_alarms_per_year": 32.4,
                "precision": 0.0357,
                "recall_days": 0.0455,
                "f1_days": 0.04,
                "false_alarm_ratio": 0.9643,
                "episodes_total": 21,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 0.0476
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.15057,
                "alerts_fired": 28,
                "alerts_per_year": 33.6,
                "tp_days": 1,
                "fp_days": 27,
                "fn_days": 21,
                "tn_days": 255,
                "false_alarms_per_year": 32.4,
                "precision": 0.0357,
                "recall_days": 0.0455,
                "f1_days": 0.04,
                "false_alarm_ratio": 0.9643,
                "episodes_total": 21,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 0.0476
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 0,
                "fp_days": 8,
                "fn_days": 22,
                "tn_days": 274,
                "false_alarms_per_year": 9.6,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 21,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 0,
                "fp_days": 21,
                "fn_days": 22,
                "tn_days": 261,
                "false_alarms_per_year": 25.2,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 21,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              }
            }
          },
          "BASE_WIND": {
            "label": "Simple Wind-Only Rule (GFS 24h Gust)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.1552,
            "roc_auc": 0.5988,
            "brier": 0.0702,
            "brier_skill_vs_clim": -0.0547,
            "brier_skill_vs_wind": 0.0,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 22,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.0628,
                0.3059
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0,
                0.0
              ],
              "brier_ci95": [
                0.0502,
                0.091
              ],
              "delta_brier_vs_wind_ci95": [
                0.0,
                0.0
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 50.98727,
                "alerts_fired": 7,
                "alerts_per_year": 8.4,
                "tp_days": 1,
                "fp_days": 6,
                "fn_days": 21,
                "tn_days": 276,
                "false_alarms_per_year": 7.2,
                "precision": 0.1429,
                "recall_days": 0.0455,
                "f1_days": 0.069,
                "false_alarm_ratio": 0.8571,
                "episodes_total": 21,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 0.0476
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 41.53388,
                "alerts_fired": 29,
                "alerts_per_year": 34.8,
                "tp_days": 4,
                "fp_days": 25,
                "fn_days": 18,
                "tn_days": 257,
                "false_alarms_per_year": 30.0,
                "precision": 0.1379,
                "recall_days": 0.1818,
                "f1_days": 0.1569,
                "false_alarm_ratio": 0.8621,
                "episodes_total": 21,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.1905
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 1,
                "fp_days": 7,
                "fn_days": 21,
                "tn_days": 275,
                "false_alarms_per_year": 8.4,
                "precision": 0.125,
                "recall_days": 0.0455,
                "f1_days": 0.0667,
                "false_alarm_ratio": 0.875,
                "episodes_total": 21,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 0.0476
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 4,
                "fp_days": 17,
                "fn_days": 18,
                "tn_days": 265,
                "false_alarms_per_year": 20.4,
                "precision": 0.1905,
                "recall_days": 0.1818,
                "f1_days": 0.186,
                "false_alarm_ratio": 0.8095,
                "episodes_total": 21,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.1905
              }
            }
          },
          "MODEL_SEVERITY": {
            "label": "Physics Severity Ridge (GFS+ICON+CAPE+API, 24h)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.1484,
            "roc_auc": 0.6259,
            "brier": 0.07288,
            "brier_skill_vs_clim": -0.095,
            "brier_skill_vs_wind": -0.0382,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 22,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.0709,
                0.3145
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0626,
                0.0693
              ],
              "brier_ci95": [
                0.0508,
                0.0964
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0029,
                0.01
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.5526,
                "alerts_fired": 6,
                "alerts_per_year": 7.2,
                "tp_days": 2,
                "fp_days": 4,
                "fn_days": 20,
                "tn_days": 278,
                "false_alarms_per_year": 4.8,
                "precision": 0.3333,
                "recall_days": 0.0909,
                "f1_days": 0.1429,
                "false_alarm_ratio": 0.6667,
                "episodes_total": 21,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.0952
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.11872,
                "alerts_fired": 18,
                "alerts_per_year": 21.6,
                "tp_days": 4,
                "fp_days": 14,
                "fn_days": 18,
                "tn_days": 268,
                "false_alarms_per_year": 16.8,
                "precision": 0.2222,
                "recall_days": 0.1818,
                "f1_days": 0.2,
                "false_alarm_ratio": 0.7778,
                "episodes_total": 21,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.1905
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 2,
                "fp_days": 6,
                "fn_days": 20,
                "tn_days": 276,
                "false_alarms_per_year": 7.2,
                "precision": 0.25,
                "recall_days": 0.0909,
                "f1_days": 0.1333,
                "false_alarm_ratio": 0.75,
                "episodes_total": 21,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.0952
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 4,
                "fp_days": 17,
                "fn_days": 18,
                "tn_days": 265,
                "false_alarms_per_year": 20.4,
                "precision": 0.1905,
                "recall_days": 0.1818,
                "f1_days": 0.186,
                "false_alarm_ratio": 0.8095,
                "episodes_total": 21,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.1905
              }
            }
          },
          "MODEL_SEVERITY_SOIL": {
            "label": "Ablation: Ridge + True ERA5 Soil (24h)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.1503,
            "roc_auc": 0.6273,
            "brier": 0.0726,
            "brier_skill_vs_clim": -0.0908,
            "brier_skill_vs_wind": -0.0342,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 22,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.0705,
                0.3202
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0629,
                0.075
              ],
              "brier_ci95": [
                0.0506,
                0.0961
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0032,
                0.0096
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.54466,
                "alerts_fired": 6,
                "alerts_per_year": 7.2,
                "tp_days": 2,
                "fp_days": 4,
                "fn_days": 20,
                "tn_days": 278,
                "false_alarms_per_year": 4.8,
                "precision": 0.3333,
                "recall_days": 0.0909,
                "f1_days": 0.1429,
                "false_alarm_ratio": 0.6667,
                "episodes_total": 21,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.0952
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.14098,
                "alerts_fired": 17,
                "alerts_per_year": 20.4,
                "tp_days": 4,
                "fp_days": 13,
                "fn_days": 18,
                "tn_days": 269,
                "false_alarms_per_year": 15.6,
                "precision": 0.2353,
                "recall_days": 0.1818,
                "f1_days": 0.2051,
                "false_alarm_ratio": 0.7647,
                "episodes_total": 21,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.1905
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 3,
                "fp_days": 5,
                "fn_days": 19,
                "tn_days": 277,
                "false_alarms_per_year": 6.0,
                "precision": 0.375,
                "recall_days": 0.1364,
                "f1_days": 0.2,
                "false_alarm_ratio": 0.625,
                "episodes_total": 21,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.1429
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 4,
                "fp_days": 17,
                "fn_days": 18,
                "tn_days": 265,
                "false_alarms_per_year": 20.4,
                "precision": 0.1905,
                "recall_days": 0.1818,
                "f1_days": 0.186,
                "false_alarm_ratio": 0.8095,
                "episodes_total": 21,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.1905
              }
            }
          },
          "MODEL_LOGREG": {
            "label": "L2 Logistic Regression (GFS+ICON+CAPE+API, 24h)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.1884,
            "roc_auc": 0.5983,
            "brier": 0.07394,
            "brier_skill_vs_clim": -0.1109,
            "brier_skill_vs_wind": -0.0533,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 22,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.0707,
                0.3543
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0269,
                0.1065
              ],
              "brier_ci95": [
                0.053,
                0.0969
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0024,
                0.0118
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.56183,
                "alerts_fired": 7,
                "alerts_per_year": 8.4,
                "tp_days": 3,
                "fp_days": 4,
                "fn_days": 19,
                "tn_days": 278,
                "false_alarms_per_year": 4.8,
                "precision": 0.4286,
                "recall_days": 0.1364,
                "f1_days": 0.2069,
                "false_alarm_ratio": 0.5714,
                "episodes_total": 21,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.1429
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.30464,
                "alerts_fired": 19,
                "alerts_per_year": 22.8,
                "tp_days": 4,
                "fp_days": 15,
                "fn_days": 18,
                "tn_days": 267,
                "false_alarms_per_year": 18.0,
                "precision": 0.2105,
                "recall_days": 0.1818,
                "f1_days": 0.1951,
                "false_alarm_ratio": 0.7895,
                "episodes_total": 21,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.1905
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 3,
                "fp_days": 5,
                "fn_days": 19,
                "tn_days": 277,
                "false_alarms_per_year": 6.0,
                "precision": 0.375,
                "recall_days": 0.1364,
                "f1_days": 0.2,
                "false_alarm_ratio": 0.625,
                "episodes_total": 21,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.1429
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 4,
                "fp_days": 17,
                "fn_days": 18,
                "tn_days": 265,
                "false_alarms_per_year": 20.4,
                "precision": 0.1905,
                "recall_days": 0.1818,
                "f1_days": 0.186,
                "false_alarm_ratio": 0.8095,
                "episodes_total": 21,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.1905
              }
            }
          },
          "MODEL_HGB": {
            "label": "Shallow Gradient Boosting (GFS+ICON+CAPE+API, 24h)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.1906,
            "roc_auc": 0.655,
            "brier": 0.07413,
            "brier_skill_vs_clim": -0.1138,
            "brier_skill_vs_wind": -0.056,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 22,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.071,
                0.3214
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0699,
                0.0954
              ],
              "brier_ci95": [
                0.0525,
                0.0999
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0036,
                0.015
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.55758,
                "alerts_fired": 11,
                "alerts_per_year": 13.2,
                "tp_days": 3,
                "fp_days": 8,
                "fn_days": 19,
                "tn_days": 274,
                "false_alarms_per_year": 9.6,
                "precision": 0.2727,
                "recall_days": 0.1364,
                "f1_days": 0.1818,
                "false_alarm_ratio": 0.7273,
                "episodes_total": 21,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.1429
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.12774,
                "alerts_fired": 18,
                "alerts_per_year": 21.6,
                "tp_days": 3,
                "fp_days": 15,
                "fn_days": 19,
                "tn_days": 267,
                "false_alarms_per_year": 18.0,
                "precision": 0.1667,
                "recall_days": 0.1364,
                "f1_days": 0.15,
                "false_alarm_ratio": 0.8333,
                "episodes_total": 21,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.1429
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 2,
                "fp_days": 6,
                "fn_days": 20,
                "tn_days": 276,
                "false_alarms_per_year": 7.2,
                "precision": 0.25,
                "recall_days": 0.0909,
                "f1_days": 0.1333,
                "false_alarm_ratio": 0.75,
                "episodes_total": 21,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.0952
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 3,
                "fp_days": 18,
                "fn_days": 19,
                "tn_days": 264,
                "false_alarms_per_year": 21.6,
                "precision": 0.1429,
                "recall_days": 0.1364,
                "f1_days": 0.1395,
                "false_alarm_ratio": 0.8571,
                "episodes_total": 21,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.1429
              }
            }
          }
        },
        "test_2026_geo_sensitivity": {
          "core5_med": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.05,
              "roc_auc": 0.9373,
              "brier": 0.02211,
              "brier_skill_vs_clim": -1.0989,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 0,
                  "fp_days": 7,
                  "fn_days": 1,
                  "tn_days": 296,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 1,
                  "fp_days": 28,
                  "fn_days": 0,
                  "tn_days": 275,
                  "false_alarms_per_year": 33.6,
                  "precision": 0.0345,
                  "recall_days": 1.0,
                  "f1_days": 0.0667,
                  "false_alarm_ratio": 0.9655,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1111,
              "roc_auc": 0.9736,
              "brier": 0.02492,
              "brier_skill_vs_clim": -1.3656,
              "brier_skill_vs_wind": -0.1271,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 0,
                  "fp_days": 6,
                  "fn_days": 1,
                  "tn_days": 297,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 1,
                  "fp_days": 17,
                  "fn_days": 0,
                  "tn_days": 286,
                  "false_alarms_per_year": 20.4,
                  "precision": 0.0556,
                  "recall_days": 1.0,
                  "f1_days": 0.1053,
                  "false_alarm_ratio": 0.9444,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "excl1_med": {
            "n_positive_days": 0,
            "n_episodes": 0,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 0,
              "n_episodes": 0,
              "pr_auc": 0.0,
              "roc_auc": 0.5,
              "brier": 0.0206,
              "brier_skill_vs_clim": -1.5693,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 0,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 0,
                  "fp_days": 7,
                  "fn_days": 0,
                  "tn_days": 297,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 0,
                  "fp_days": 29,
                  "fn_days": 0,
                  "tn_days": 275,
                  "false_alarms_per_year": 34.8,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 0,
                  "tn_days": 296,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 0,
                  "fp_days": 21,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 0,
              "n_episodes": 0,
              "pr_auc": 0.0,
              "roc_auc": 0.5,
              "brier": 0.02486,
              "brier_skill_vs_clim": -2.1014,
              "brier_skill_vs_wind": -0.2071,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 0,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 0,
                  "fp_days": 6,
                  "fn_days": 0,
                  "tn_days": 298,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 0,
                  "fp_days": 18,
                  "fn_days": 0,
                  "tn_days": 286,
                  "false_alarms_per_year": 21.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 0,
                  "tn_days": 296,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 0,
                  "fp_days": 21,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              }
            }
          },
          "all10_med": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.05,
              "roc_auc": 0.9373,
              "brier": 0.02211,
              "brier_skill_vs_clim": -1.0989,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 0,
                  "fp_days": 7,
                  "fn_days": 1,
                  "tn_days": 296,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 1,
                  "fp_days": 28,
                  "fn_days": 0,
                  "tn_days": 275,
                  "false_alarms_per_year": 33.6,
                  "precision": 0.0345,
                  "recall_days": 1.0,
                  "f1_days": 0.0667,
                  "false_alarm_ratio": 0.9655,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1111,
              "roc_auc": 0.9736,
              "brier": 0.02492,
              "brier_skill_vs_clim": -1.3656,
              "brier_skill_vs_wind": -0.1271,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 0,
                  "fp_days": 6,
                  "fn_days": 1,
                  "tn_days": 297,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 1,
                  "fp_days": 17,
                  "fn_days": 0,
                  "tn_days": 286,
                  "false_alarms_per_year": 20.4,
                  "precision": 0.0556,
                  "recall_days": 1.0,
                  "f1_days": 0.1053,
                  "false_alarm_ratio": 0.9444,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "ibge26_med": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.05,
              "roc_auc": 0.9373,
              "brier": 0.02211,
              "brier_skill_vs_clim": -1.0989,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 0,
                  "fp_days": 7,
                  "fn_days": 1,
                  "tn_days": 296,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 1,
                  "fp_days": 28,
                  "fn_days": 0,
                  "tn_days": 275,
                  "false_alarms_per_year": 33.6,
                  "precision": 0.0345,
                  "recall_days": 1.0,
                  "f1_days": 0.0667,
                  "false_alarm_ratio": 0.9655,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1111,
              "roc_auc": 0.9736,
              "brier": 0.02492,
              "brier_skill_vs_clim": -1.3656,
              "brier_skill_vs_wind": -0.1271,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 0,
                  "fp_days": 6,
                  "fn_days": 1,
                  "tn_days": 297,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 1,
                  "fp_days": 17,
                  "fn_days": 0,
                  "tn_days": 286,
                  "false_alarms_per_year": 20.4,
                  "precision": 0.0556,
                  "recall_days": 1.0,
                  "f1_days": 0.1053,
                  "false_alarm_ratio": 0.9444,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "core5_elev_15k": {
            "n_positive_days": 22,
            "n_episodes": 21,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 22,
              "n_episodes": 21,
              "pr_auc": 0.1552,
              "roc_auc": 0.5988,
              "brier": 0.0702,
              "brier_skill_vs_clim": -0.0547,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 22,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0628,
                  0.3059
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0502,
                  0.091
                ],
                "delta_brier_vs_wind_ci95": [
                  0.0,
                  0.0
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 1,
                  "fp_days": 6,
                  "fn_days": 21,
                  "tn_days": 276,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.1429,
                  "recall_days": 0.0455,
                  "f1_days": 0.069,
                  "false_alarm_ratio": 0.8571,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0476
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 4,
                  "fp_days": 25,
                  "fn_days": 18,
                  "tn_days": 257,
                  "false_alarms_per_year": 30.0,
                  "precision": 0.1379,
                  "recall_days": 0.1818,
                  "f1_days": 0.1569,
                  "false_alarm_ratio": 0.8621,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.1905
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 1,
                  "fp_days": 7,
                  "fn_days": 21,
                  "tn_days": 275,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.125,
                  "recall_days": 0.0455,
                  "f1_days": 0.0667,
                  "false_alarm_ratio": 0.875,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0476
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 4,
                  "fp_days": 17,
                  "fn_days": 18,
                  "tn_days": 265,
                  "false_alarms_per_year": 20.4,
                  "precision": 0.1905,
                  "recall_days": 0.1818,
                  "f1_days": 0.186,
                  "false_alarm_ratio": 0.8095,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.1905
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 22,
              "n_episodes": 21,
              "pr_auc": 0.1484,
              "roc_auc": 0.6259,
              "brier": 0.07288,
              "brier_skill_vs_clim": -0.095,
              "brier_skill_vs_wind": -0.0382,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 22,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0709,
                  0.3145
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  -0.0626,
                  0.0693
                ],
                "brier_ci95": [
                  0.0508,
                  0.0964
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0029,
                  0.01
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 2,
                  "fp_days": 4,
                  "fn_days": 20,
                  "tn_days": 278,
                  "false_alarms_per_year": 4.8,
                  "precision": 0.3333,
                  "recall_days": 0.0909,
                  "f1_days": 0.1429,
                  "false_alarm_ratio": 0.6667,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.0952
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 4,
                  "fp_days": 14,
                  "fn_days": 18,
                  "tn_days": 268,
                  "false_alarms_per_year": 16.8,
                  "precision": 0.2222,
                  "recall_days": 0.1818,
                  "f1_days": 0.2,
                  "false_alarm_ratio": 0.7778,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.1905
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 20,
                  "tn_days": 276,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0909,
                  "f1_days": 0.1333,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.0952
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 4,
                  "fp_days": 17,
                  "fn_days": 18,
                  "tn_days": 265,
                  "false_alarms_per_year": 20.4,
                  "precision": 0.1905,
                  "recall_days": 0.1818,
                  "f1_days": 0.186,
                  "false_alarm_ratio": 0.8095,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.1905
                }
              }
            }
          },
          "core5_elev_10k": {
            "n_positive_days": 44,
            "n_episodes": 34,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 44,
              "n_episodes": 34,
              "pr_auc": 0.2166,
              "roc_auc": 0.625,
              "brier": 0.12571,
              "brier_skill_vs_clim": -0.0095,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 44,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.1322,
                  0.3365
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0931,
                  0.1616
                ],
                "delta_brier_vs_wind_ci95": [
                  0.0,
                  0.0
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 1,
                  "fp_days": 6,
                  "fn_days": 43,
                  "tn_days": 254,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.1429,
                  "recall_days": 0.0227,
                  "f1_days": 0.0392,
                  "false_alarm_ratio": 0.8571,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 6,
                  "fp_days": 23,
                  "fn_days": 38,
                  "tn_days": 237,
                  "false_alarms_per_year": 27.6,
                  "precision": 0.2069,
                  "recall_days": 0.1364,
                  "f1_days": 0.1644,
                  "false_alarm_ratio": 0.7931,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.1176
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 1,
                  "fp_days": 7,
                  "fn_days": 43,
                  "tn_days": 253,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.125,
                  "recall_days": 0.0227,
                  "f1_days": 0.0385,
                  "false_alarm_ratio": 0.875,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 5,
                  "fp_days": 16,
                  "fn_days": 39,
                  "tn_days": 244,
                  "false_alarms_per_year": 19.2,
                  "precision": 0.2381,
                  "recall_days": 0.1136,
                  "f1_days": 0.1538,
                  "false_alarm_ratio": 0.7619,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 3,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.0882
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 44,
              "n_episodes": 34,
              "pr_auc": 0.2515,
              "roc_auc": 0.6838,
              "brier": 0.12483,
              "brier_skill_vs_clim": -0.0025,
              "brier_skill_vs_wind": 0.007,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 44,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.153,
                  0.396
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  -0.0112,
                  0.1005
                ],
                "brier_ci95": [
                  0.093,
                  0.16
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0077,
                  0.0073
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 2,
                  "fp_days": 4,
                  "fn_days": 42,
                  "tn_days": 256,
                  "false_alarms_per_year": 4.8,
                  "precision": 0.3333,
                  "recall_days": 0.0455,
                  "f1_days": 0.08,
                  "false_alarm_ratio": 0.6667,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.0294
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 6,
                  "fp_days": 12,
                  "fn_days": 38,
                  "tn_days": 248,
                  "false_alarms_per_year": 14.4,
                  "precision": 0.3333,
                  "recall_days": 0.1364,
                  "f1_days": 0.1935,
                  "false_alarm_ratio": 0.6667,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.1176
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 42,
                  "tn_days": 254,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0455,
                  "f1_days": 0.0769,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.0294
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 6,
                  "fp_days": 15,
                  "fn_days": 38,
                  "tn_days": 245,
                  "false_alarms_per_year": 18.0,
                  "precision": 0.2857,
                  "recall_days": 0.1364,
                  "f1_days": 0.1846,
                  "false_alarm_ratio": 0.7143,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.1176
                }
              }
            }
          },
          "ibge26_elev_15k": {
            "n_positive_days": 26,
            "n_episodes": 23,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 26,
              "n_episodes": 23,
              "pr_auc": 0.2084,
              "roc_auc": 0.6385,
              "brier": 0.07646,
              "brier_skill_vs_clim": 0.0122,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 26,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0949,
                  0.3875
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0539,
                  0.1011
                ],
                "delta_brier_vs_wind_ci95": [
                  0.0,
                  0.0
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 2,
                  "fp_days": 5,
                  "fn_days": 24,
                  "tn_days": 273,
                  "false_alarms_per_year": 6.0,
                  "precision": 0.2857,
                  "recall_days": 0.0769,
                  "f1_days": 0.1212,
                  "false_alarm_ratio": 0.7143,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.087
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 7,
                  "fp_days": 22,
                  "fn_days": 19,
                  "tn_days": 256,
                  "false_alarms_per_year": 26.4,
                  "precision": 0.2414,
                  "recall_days": 0.2692,
                  "f1_days": 0.2545,
                  "false_alarm_ratio": 0.7586,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 6,
                  "episodes_caught_any_day": 6,
                  "episode_onset_recall": 0.2609
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 24,
                  "tn_days": 272,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0769,
                  "f1_days": 0.1176,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.087
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 6,
                  "fp_days": 15,
                  "fn_days": 20,
                  "tn_days": 263,
                  "false_alarms_per_year": 18.0,
                  "precision": 0.2857,
                  "recall_days": 0.2308,
                  "f1_days": 0.2553,
                  "false_alarm_ratio": 0.7143,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 5,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.2174
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 26,
              "n_episodes": 23,
              "pr_auc": 0.2054,
              "roc_auc": 0.655,
              "brier": 0.07726,
              "brier_skill_vs_clim": 0.0018,
              "brier_skill_vs_wind": -0.0106,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 26,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0954,
                  0.3983
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  -0.0733,
                  0.0748
                ],
                "brier_ci95": [
                  0.0534,
                  0.1031
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0053,
                  0.0084
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 2,
                  "fp_days": 4,
                  "fn_days": 24,
                  "tn_days": 274,
                  "false_alarms_per_year": 4.8,
                  "precision": 0.3333,
                  "recall_days": 0.0769,
                  "f1_days": 0.125,
                  "false_alarm_ratio": 0.6667,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.087
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 7,
                  "fp_days": 11,
                  "fn_days": 19,
                  "tn_days": 267,
                  "false_alarms_per_year": 13.2,
                  "precision": 0.3889,
                  "recall_days": 0.2692,
                  "f1_days": 0.3182,
                  "false_alarm_ratio": 0.6111,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 6,
                  "episodes_caught_any_day": 6,
                  "episode_onset_recall": 0.2609
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 24,
                  "tn_days": 272,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0769,
                  "f1_days": 0.1176,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.087
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 7,
                  "fp_days": 14,
                  "fn_days": 19,
                  "tn_days": 264,
                  "false_alarms_per_year": 16.8,
                  "precision": 0.3333,
                  "recall_days": 0.2692,
                  "f1_days": 0.2979,
                  "false_alarm_ratio": 0.6667,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 6,
                  "episodes_caught_any_day": 6,
                  "episode_onset_recall": 0.2609
                }
              }
            }
          }
        }
      },
      "elev_48h": {
        "lead_days": 2,
        "lead_hours": 48,
        "target_col": "y_elev_core5",
        "target_name": "PLAIN_15K_CHI",
        "train_window": "2024-01-20..2025-12-31",
        "test_window": "2026-01-01..2026-10-31",
        "selected_hyperparams_from_train_cv": {
          "ridge_alpha": 300.0,
          "ridge_soil_alpha": 300.0,
          "logreg_alpha": 2.0
        },
        "train_oof": {
          "BASE_CLIM": {
            "label": "Seasonal Climatology (No Weather)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.1568,
            "roc_auc": 0.6197,
            "brier": 0.09542,
            "brier_skill_vs_clim": 0.0,
            "brier_skill_vs_wind": -0.0706,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 77,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.1097,
                0.2195
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.2559,
                -0.0159
              ],
              "brier_ci95": [
                0.0733,
                0.1201
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0019,
                0.0156
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.15057,
                "alerts_fired": 57,
                "alerts_per_year": 29.2,
                "tp_days": 12,
                "fp_days": 45,
                "fn_days": 65,
                "tn_days": 590,
                "false_alarms_per_year": 23.1,
                "precision": 0.2105,
                "recall_days": 0.1558,
                "f1_days": 0.1791,
                "false_alarm_ratio": 0.7895,
                "episodes_total": 54,
                "episodes_caught_at_onset": 8,
                "episodes_caught_any_day": 8,
                "episode_onset_recall": 0.1481
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.15057,
                "alerts_fired": 57,
                "alerts_per_year": 29.2,
                "tp_days": 12,
                "fp_days": 45,
                "fn_days": 65,
                "tn_days": 590,
                "false_alarms_per_year": 23.1,
                "precision": 0.2105,
                "recall_days": 0.1558,
                "f1_days": 0.1791,
                "false_alarm_ratio": 0.7895,
                "episodes_total": 54,
                "episodes_caught_at_onset": 8,
                "episodes_caught_any_day": 8,
                "episode_onset_recall": 0.1481
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 1,
                "fp_days": 18,
                "fn_days": 76,
                "tn_days": 617,
                "false_alarms_per_year": 9.2,
                "precision": 0.0526,
                "recall_days": 0.013,
                "f1_days": 0.0208,
                "false_alarm_ratio": 0.9474,
                "episodes_total": 54,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 0.0185
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 12,
                "fp_days": 37,
                "fn_days": 65,
                "tn_days": 598,
                "false_alarms_per_year": 19.0,
                "precision": 0.2449,
                "recall_days": 0.1558,
                "f1_days": 0.1905,
                "false_alarm_ratio": 0.7551,
                "episodes_total": 54,
                "episodes_caught_at_onset": 8,
                "episodes_caught_any_day": 8,
                "episode_onset_recall": 0.1481
              }
            }
          },
          "BASE_WIND": {
            "label": "Simple Wind-Only Rule (GFS 48h Gust)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.2767,
            "roc_auc": 0.6842,
            "brier": 0.08912,
            "brier_skill_vs_clim": 0.066,
            "brier_skill_vs_wind": 0.0,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 77,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.1776,
                0.4164
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0,
                0.0
              ],
              "brier_ci95": [
                0.0694,
                0.1099
              ],
              "delta_brier_vs_wind_ci95": [
                0.0,
                0.0
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 52.6,
                "alerts_fired": 22,
                "alerts_per_year": 11.3,
                "tp_days": 10,
                "fp_days": 12,
                "fn_days": 67,
                "tn_days": 623,
                "false_alarms_per_year": 6.2,
                "precision": 0.4545,
                "recall_days": 0.1299,
                "f1_days": 0.202,
                "false_alarm_ratio": 0.5455,
                "episodes_total": 54,
                "episodes_caught_at_onset": 7,
                "episodes_caught_any_day": 8,
                "episode_onset_recall": 0.1296
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 42.60041,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 19,
                "fp_days": 30,
                "fn_days": 58,
                "tn_days": 605,
                "false_alarms_per_year": 15.4,
                "precision": 0.3878,
                "recall_days": 0.2468,
                "f1_days": 0.3016,
                "false_alarm_ratio": 0.6122,
                "episodes_total": 54,
                "episodes_caught_at_onset": 11,
                "episodes_caught_any_day": 13,
                "episode_onset_recall": 0.2037
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 9,
                "fp_days": 10,
                "fn_days": 68,
                "tn_days": 625,
                "false_alarms_per_year": 5.1,
                "precision": 0.4737,
                "recall_days": 0.1169,
                "f1_days": 0.1875,
                "false_alarm_ratio": 0.5263,
                "episodes_total": 54,
                "episodes_caught_at_onset": 6,
                "episodes_caught_any_day": 7,
                "episode_onset_recall": 0.1111
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 19,
                "fp_days": 30,
                "fn_days": 58,
                "tn_days": 605,
                "false_alarms_per_year": 15.4,
                "precision": 0.3878,
                "recall_days": 0.2468,
                "f1_days": 0.3016,
                "false_alarm_ratio": 0.6122,
                "episodes_total": 54,
                "episodes_caught_at_onset": 11,
                "episodes_caught_any_day": 13,
                "episode_onset_recall": 0.2037
              }
            }
          },
          "MODEL_SEVERITY": {
            "label": "Physics Severity Ridge (GFS+ICON+CAPE+API, 48h)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.3552,
            "roc_auc": 0.801,
            "brier": 0.08403,
            "brier_skill_vs_clim": 0.1194,
            "brier_skill_vs_wind": 0.0572,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 77,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.256,
                0.5105
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0284,
                0.1591
              ],
              "brier_ci95": [
                0.065,
                0.1028
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0113,
                -0.0004
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.5016,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 11,
                "fp_days": 9,
                "fn_days": 66,
                "tn_days": 626,
                "false_alarms_per_year": 4.6,
                "precision": 0.55,
                "recall_days": 0.1429,
                "f1_days": 0.2268,
                "false_alarm_ratio": 0.45,
                "episodes_total": 54,
                "episodes_caught_at_onset": 7,
                "episodes_caught_any_day": 9,
                "episode_onset_recall": 0.1296
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.12035,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 22,
                "fp_days": 27,
                "fn_days": 55,
                "tn_days": 608,
                "false_alarms_per_year": 13.9,
                "precision": 0.449,
                "recall_days": 0.2857,
                "f1_days": 0.3492,
                "false_alarm_ratio": 0.551,
                "episodes_total": 54,
                "episodes_caught_at_onset": 13,
                "episodes_caught_any_day": 17,
                "episode_onset_recall": 0.2407
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 11,
                "fp_days": 8,
                "fn_days": 66,
                "tn_days": 627,
                "false_alarms_per_year": 4.1,
                "precision": 0.5789,
                "recall_days": 0.1429,
                "f1_days": 0.2292,
                "false_alarm_ratio": 0.4211,
                "episodes_total": 54,
                "episodes_caught_at_onset": 7,
                "episodes_caught_any_day": 9,
                "episode_onset_recall": 0.1296
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 22,
                "fp_days": 27,
                "fn_days": 55,
                "tn_days": 608,
                "false_alarms_per_year": 13.9,
                "precision": 0.449,
                "recall_days": 0.2857,
                "f1_days": 0.3492,
                "false_alarm_ratio": 0.551,
                "episodes_total": 54,
                "episodes_caught_at_onset": 13,
                "episodes_caught_any_day": 17,
                "episode_onset_recall": 0.2407
              }
            }
          },
          "MODEL_SEVERITY_SOIL": {
            "label": "Ablation: Ridge + True ERA5 Soil (48h)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.3542,
            "roc_auc": 0.8004,
            "brier": 0.08407,
            "brier_skill_vs_clim": 0.119,
            "brier_skill_vs_wind": 0.0567,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 77,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.2549,
                0.5093
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0266,
                0.1578
              ],
              "brier_ci95": [
                0.065,
                0.1028
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0113,
                -0.0004
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.5087,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 11,
                "fp_days": 9,
                "fn_days": 66,
                "tn_days": 626,
                "false_alarms_per_year": 4.6,
                "precision": 0.55,
                "recall_days": 0.1429,
                "f1_days": 0.2268,
                "false_alarm_ratio": 0.45,
                "episodes_total": 54,
                "episodes_caught_at_onset": 7,
                "episodes_caught_any_day": 9,
                "episode_onset_recall": 0.1296
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.11781,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 22,
                "fp_days": 27,
                "fn_days": 55,
                "tn_days": 608,
                "false_alarms_per_year": 13.9,
                "precision": 0.449,
                "recall_days": 0.2857,
                "f1_days": 0.3492,
                "false_alarm_ratio": 0.551,
                "episodes_total": 54,
                "episodes_caught_at_onset": 13,
                "episodes_caught_any_day": 17,
                "episode_onset_recall": 0.2407
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 11,
                "fp_days": 8,
                "fn_days": 66,
                "tn_days": 627,
                "false_alarms_per_year": 4.1,
                "precision": 0.5789,
                "recall_days": 0.1429,
                "f1_days": 0.2292,
                "false_alarm_ratio": 0.4211,
                "episodes_total": 54,
                "episodes_caught_at_onset": 7,
                "episodes_caught_any_day": 9,
                "episode_onset_recall": 0.1296
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 22,
                "fp_days": 27,
                "fn_days": 55,
                "tn_days": 608,
                "false_alarms_per_year": 13.9,
                "precision": 0.449,
                "recall_days": 0.2857,
                "f1_days": 0.3492,
                "false_alarm_ratio": 0.551,
                "episodes_total": 54,
                "episodes_caught_at_onset": 13,
                "episodes_caught_any_day": 17,
                "episode_onset_recall": 0.2407
              }
            }
          },
          "MODEL_LOGREG": {
            "label": "L2 Logistic Regression (GFS+ICON+CAPE+API, 48h)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.3712,
            "roc_auc": 0.8074,
            "brier": 0.08313,
            "brier_skill_vs_clim": 0.1287,
            "brier_skill_vs_wind": 0.0672,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 77,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.2718,
                0.5099
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.011,
                0.1915
              ],
              "brier_ci95": [
                0.0649,
                0.1013
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0145,
                0.0
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.58351,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 11,
                "fp_days": 9,
                "fn_days": 66,
                "tn_days": 626,
                "false_alarms_per_year": 4.6,
                "precision": 0.55,
                "recall_days": 0.1429,
                "f1_days": 0.2268,
                "false_alarm_ratio": 0.45,
                "episodes_total": 54,
                "episodes_caught_at_onset": 7,
                "episodes_caught_any_day": 9,
                "episode_onset_recall": 0.1296
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.33891,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 22,
                "fp_days": 27,
                "fn_days": 55,
                "tn_days": 608,
                "false_alarms_per_year": 13.9,
                "precision": 0.449,
                "recall_days": 0.2857,
                "f1_days": 0.3492,
                "false_alarm_ratio": 0.551,
                "episodes_total": 54,
                "episodes_caught_at_onset": 13,
                "episodes_caught_any_day": 17,
                "episode_onset_recall": 0.2407
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 10,
                "fp_days": 9,
                "fn_days": 67,
                "tn_days": 626,
                "false_alarms_per_year": 4.6,
                "precision": 0.5263,
                "recall_days": 0.1299,
                "f1_days": 0.2083,
                "false_alarm_ratio": 0.4737,
                "episodes_total": 54,
                "episodes_caught_at_onset": 6,
                "episodes_caught_any_day": 9,
                "episode_onset_recall": 0.1111
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 22,
                "fp_days": 27,
                "fn_days": 55,
                "tn_days": 608,
                "false_alarms_per_year": 13.9,
                "precision": 0.449,
                "recall_days": 0.2857,
                "f1_days": 0.3492,
                "false_alarm_ratio": 0.551,
                "episodes_total": 54,
                "episodes_caught_at_onset": 13,
                "episodes_caught_any_day": 17,
                "episode_onset_recall": 0.2407
              }
            }
          },
          "MODEL_HGB": {
            "label": "Shallow Gradient Boosting (GFS+ICON+CAPE+API, 48h)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.3123,
            "roc_auc": 0.7771,
            "brier": 0.08767,
            "brier_skill_vs_clim": 0.0812,
            "brier_skill_vs_wind": 0.0163,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 77,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.2235,
                0.4524
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0451,
                0.1272
              ],
              "brier_ci95": [
                0.0687,
                0.1084
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0079,
                0.0049
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.43511,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 10,
                "fp_days": 10,
                "fn_days": 67,
                "tn_days": 625,
                "false_alarms_per_year": 5.1,
                "precision": 0.5,
                "recall_days": 0.1299,
                "f1_days": 0.2062,
                "false_alarm_ratio": 0.5,
                "episodes_total": 54,
                "episodes_caught_at_onset": 7,
                "episodes_caught_any_day": 10,
                "episode_onset_recall": 0.1296
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.1078,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 20,
                "fp_days": 29,
                "fn_days": 57,
                "tn_days": 606,
                "false_alarms_per_year": 14.9,
                "precision": 0.4082,
                "recall_days": 0.2597,
                "f1_days": 0.3175,
                "false_alarm_ratio": 0.5918,
                "episodes_total": 54,
                "episodes_caught_at_onset": 12,
                "episodes_caught_any_day": 16,
                "episode_onset_recall": 0.2222
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 9,
                "fp_days": 10,
                "fn_days": 68,
                "tn_days": 625,
                "false_alarms_per_year": 5.1,
                "precision": 0.4737,
                "recall_days": 0.1169,
                "f1_days": 0.1875,
                "false_alarm_ratio": 0.5263,
                "episodes_total": 54,
                "episodes_caught_at_onset": 6,
                "episodes_caught_any_day": 9,
                "episode_onset_recall": 0.1111
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 20,
                "fp_days": 29,
                "fn_days": 57,
                "tn_days": 606,
                "false_alarms_per_year": 14.9,
                "precision": 0.4082,
                "recall_days": 0.2597,
                "f1_days": 0.3175,
                "false_alarm_ratio": 0.5918,
                "episodes_total": 54,
                "episodes_caught_at_onset": 12,
                "episodes_caught_any_day": 16,
                "episode_onset_recall": 0.2222
              }
            }
          }
        },
        "test_2026": {
          "BASE_CLIM": {
            "label": "Seasonal Climatology (No Weather)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.1017,
            "roc_auc": 0.6364,
            "brier": 0.06656,
            "brier_skill_vs_clim": 0.0,
            "brier_skill_vs_wind": 0.0832,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 22,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.0631,
                0.1552
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.1883,
                0.0338
              ],
              "brier_ci95": [
                0.0449,
                0.0882
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0155,
                0.0029
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.15057,
                "alerts_fired": 28,
                "alerts_per_year": 33.6,
                "tp_days": 1,
                "fp_days": 27,
                "fn_days": 21,
                "tn_days": 255,
                "false_alarms_per_year": 32.4,
                "precision": 0.0357,
                "recall_days": 0.0455,
                "f1_days": 0.04,
                "false_alarm_ratio": 0.9643,
                "episodes_total": 21,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 0.0476
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.15057,
                "alerts_fired": 28,
                "alerts_per_year": 33.6,
                "tp_days": 1,
                "fp_days": 27,
                "fn_days": 21,
                "tn_days": 255,
                "false_alarms_per_year": 32.4,
                "precision": 0.0357,
                "recall_days": 0.0455,
                "f1_days": 0.04,
                "false_alarm_ratio": 0.9643,
                "episodes_total": 21,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 0.0476
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 0,
                "fp_days": 8,
                "fn_days": 22,
                "tn_days": 274,
                "false_alarms_per_year": 9.6,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 21,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 0,
                "fp_days": 21,
                "fn_days": 22,
                "tn_days": 261,
                "false_alarms_per_year": 25.2,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 21,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              }
            }
          },
          "BASE_WIND": {
            "label": "Simple Wind-Only Rule (GFS 48h Gust)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.15,
            "roc_auc": 0.5845,
            "brier": 0.07259,
            "brier_skill_vs_clim": -0.0907,
            "brier_skill_vs_wind": 0.0,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 22,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.0641,
                0.2861
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0,
                0.0
              ],
              "brier_ci95": [
                0.0521,
                0.0939
              ],
              "delta_brier_vs_wind_ci95": [
                0.0,
                0.0
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 52.6,
                "alerts_fired": 11,
                "alerts_per_year": 13.2,
                "tp_days": 1,
                "fp_days": 10,
                "fn_days": 21,
                "tn_days": 272,
                "false_alarms_per_year": 12.0,
                "precision": 0.0909,
                "recall_days": 0.0455,
                "f1_days": 0.0606,
                "false_alarm_ratio": 0.9091,
                "episodes_total": 21,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 0.0476
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 42.60041,
                "alerts_fired": 32,
                "alerts_per_year": 38.4,
                "tp_days": 4,
                "fp_days": 28,
                "fn_days": 18,
                "tn_days": 254,
                "false_alarms_per_year": 33.6,
                "precision": 0.125,
                "recall_days": 0.1818,
                "f1_days": 0.1481,
                "false_alarm_ratio": 0.875,
                "episodes_total": 21,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.1905
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 1,
                "fp_days": 7,
                "fn_days": 21,
                "tn_days": 275,
                "false_alarms_per_year": 8.4,
                "precision": 0.125,
                "recall_days": 0.0455,
                "f1_days": 0.0667,
                "false_alarm_ratio": 0.875,
                "episodes_total": 21,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 0.0476
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 2,
                "fp_days": 19,
                "fn_days": 20,
                "tn_days": 263,
                "false_alarms_per_year": 22.8,
                "precision": 0.0952,
                "recall_days": 0.0909,
                "f1_days": 0.093,
                "false_alarm_ratio": 0.9048,
                "episodes_total": 21,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.0952
              }
            }
          },
          "MODEL_SEVERITY": {
            "label": "Physics Severity Ridge (GFS+ICON+CAPE+API, 48h)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.1433,
            "roc_auc": 0.6206,
            "brier": 0.07976,
            "brier_skill_vs_clim": -0.1983,
            "brier_skill_vs_wind": -0.0987,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 22,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.0733,
                0.2855
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0739,
                0.0622
              ],
              "brier_ci95": [
                0.0562,
                0.1031
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0012,
                0.0176
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.5016,
                "alerts_fired": 11,
                "alerts_per_year": 13.2,
                "tp_days": 3,
                "fp_days": 8,
                "fn_days": 19,
                "tn_days": 274,
                "false_alarms_per_year": 9.6,
                "precision": 0.2727,
                "recall_days": 0.1364,
                "f1_days": 0.1818,
                "false_alarm_ratio": 0.7273,
                "episodes_total": 21,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.1429
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.12035,
                "alerts_fired": 32,
                "alerts_per_year": 38.4,
                "tp_days": 5,
                "fp_days": 27,
                "fn_days": 17,
                "tn_days": 255,
                "false_alarms_per_year": 32.4,
                "precision": 0.1562,
                "recall_days": 0.2273,
                "f1_days": 0.1852,
                "false_alarm_ratio": 0.8438,
                "episodes_total": 21,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 5,
                "episode_onset_recall": 0.2381
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 2,
                "fp_days": 6,
                "fn_days": 20,
                "tn_days": 276,
                "false_alarms_per_year": 7.2,
                "precision": 0.25,
                "recall_days": 0.0909,
                "f1_days": 0.1333,
                "false_alarm_ratio": 0.75,
                "episodes_total": 21,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.0952
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 5,
                "fp_days": 16,
                "fn_days": 17,
                "tn_days": 266,
                "false_alarms_per_year": 19.2,
                "precision": 0.2381,
                "recall_days": 0.2273,
                "f1_days": 0.2326,
                "false_alarm_ratio": 0.7619,
                "episodes_total": 21,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 5,
                "episode_onset_recall": 0.2381
              }
            }
          },
          "MODEL_SEVERITY_SOIL": {
            "label": "Ablation: Ridge + True ERA5 Soil (48h)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.1421,
            "roc_auc": 0.6207,
            "brier": 0.07952,
            "brier_skill_vs_clim": -0.1947,
            "brier_skill_vs_wind": -0.0954,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 22,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.0731,
                0.285
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0745,
                0.0618
              ],
              "brier_ci95": [
                0.0562,
                0.1029
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0014,
                0.0172
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.5087,
                "alerts_fired": 10,
                "alerts_per_year": 12.0,
                "tp_days": 3,
                "fp_days": 7,
                "fn_days": 19,
                "tn_days": 275,
                "false_alarms_per_year": 8.4,
                "precision": 0.3,
                "recall_days": 0.1364,
                "f1_days": 0.1875,
                "false_alarm_ratio": 0.7,
                "episodes_total": 21,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.1429
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.11781,
                "alerts_fired": 32,
                "alerts_per_year": 38.4,
                "tp_days": 5,
                "fp_days": 27,
                "fn_days": 17,
                "tn_days": 255,
                "false_alarms_per_year": 32.4,
                "precision": 0.1562,
                "recall_days": 0.2273,
                "f1_days": 0.1852,
                "false_alarm_ratio": 0.8438,
                "episodes_total": 21,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 5,
                "episode_onset_recall": 0.2381
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 2,
                "fp_days": 6,
                "fn_days": 20,
                "tn_days": 276,
                "false_alarms_per_year": 7.2,
                "precision": 0.25,
                "recall_days": 0.0909,
                "f1_days": 0.1333,
                "false_alarm_ratio": 0.75,
                "episodes_total": 21,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.0952
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 5,
                "fp_days": 16,
                "fn_days": 17,
                "tn_days": 266,
                "false_alarms_per_year": 19.2,
                "precision": 0.2381,
                "recall_days": 0.2273,
                "f1_days": 0.2326,
                "false_alarm_ratio": 0.7619,
                "episodes_total": 21,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 5,
                "episode_onset_recall": 0.2381
              }
            }
          },
          "MODEL_LOGREG": {
            "label": "L2 Logistic Regression (GFS+ICON+CAPE+API, 48h)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.2144,
            "roc_auc": 0.6027,
            "brier": 0.07992,
            "brier_skill_vs_clim": -0.2007,
            "brier_skill_vs_wind": -0.1009,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 22,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.0829,
                0.3838
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0383,
                0.1725
              ],
              "brier_ci95": [
                0.059,
                0.1018
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0015,
                0.0186
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.58351,
                "alerts_fired": 10,
                "alerts_per_year": 12.0,
                "tp_days": 4,
                "fp_days": 6,
                "fn_days": 18,
                "tn_days": 276,
                "false_alarms_per_year": 7.2,
                "precision": 0.4,
                "recall_days": 0.1818,
                "f1_days": 0.25,
                "false_alarm_ratio": 0.6,
                "episodes_total": 21,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.1905
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.33891,
                "alerts_fired": 26,
                "alerts_per_year": 31.2,
                "tp_days": 5,
                "fp_days": 21,
                "fn_days": 17,
                "tn_days": 261,
                "false_alarms_per_year": 25.2,
                "precision": 0.1923,
                "recall_days": 0.2273,
                "f1_days": 0.2083,
                "false_alarm_ratio": 0.8077,
                "episodes_total": 21,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 5,
                "episode_onset_recall": 0.2381
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 4,
                "fp_days": 4,
                "fn_days": 18,
                "tn_days": 278,
                "false_alarms_per_year": 4.8,
                "precision": 0.5,
                "recall_days": 0.1818,
                "f1_days": 0.2667,
                "false_alarm_ratio": 0.5,
                "episodes_total": 21,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.1905
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 5,
                "fp_days": 16,
                "fn_days": 17,
                "tn_days": 266,
                "false_alarms_per_year": 19.2,
                "precision": 0.2381,
                "recall_days": 0.2273,
                "f1_days": 0.2326,
                "false_alarm_ratio": 0.7619,
                "episodes_total": 21,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 5,
                "episode_onset_recall": 0.2381
              }
            }
          },
          "MODEL_HGB": {
            "label": "Shallow Gradient Boosting (GFS+ICON+CAPE+API, 48h)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.1444,
            "roc_auc": 0.645,
            "brier": 0.07526,
            "brier_skill_vs_clim": -0.1308,
            "brier_skill_vs_wind": -0.0368,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 22,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.0806,
                0.286
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0914,
                0.0959
              ],
              "brier_ci95": [
                0.0523,
                0.0983
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0076,
                0.0148
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.43511,
                "alerts_fired": 15,
                "alerts_per_year": 18.0,
                "tp_days": 3,
                "fp_days": 12,
                "fn_days": 19,
                "tn_days": 270,
                "false_alarms_per_year": 14.4,
                "precision": 0.2,
                "recall_days": 0.1364,
                "f1_days": 0.1622,
                "false_alarm_ratio": 0.8,
                "episodes_total": 21,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.1429
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.1078,
                "alerts_fired": 28,
                "alerts_per_year": 33.6,
                "tp_days": 5,
                "fp_days": 23,
                "fn_days": 17,
                "tn_days": 259,
                "false_alarms_per_year": 27.6,
                "precision": 0.1786,
                "recall_days": 0.2273,
                "f1_days": 0.2,
                "false_alarm_ratio": 0.8214,
                "episodes_total": 21,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 5,
                "episode_onset_recall": 0.2381
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 2,
                "fp_days": 6,
                "fn_days": 20,
                "tn_days": 276,
                "false_alarms_per_year": 7.2,
                "precision": 0.25,
                "recall_days": 0.0909,
                "f1_days": 0.1333,
                "false_alarm_ratio": 0.75,
                "episodes_total": 21,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.0952
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 5,
                "fp_days": 16,
                "fn_days": 17,
                "tn_days": 266,
                "false_alarms_per_year": 19.2,
                "precision": 0.2381,
                "recall_days": 0.2273,
                "f1_days": 0.2326,
                "false_alarm_ratio": 0.7619,
                "episodes_total": 21,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 5,
                "episode_onset_recall": 0.2381
              }
            }
          }
        },
        "test_2026_geo_sensitivity": {
          "core5_med": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.0357,
              "roc_auc": 0.9158,
              "brier": 0.02445,
              "brier_skill_vs_clim": -1.3203,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 52.6,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 0,
                  "fp_days": 11,
                  "fn_days": 1,
                  "tn_days": 292,
                  "false_alarms_per_year": 13.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 42.60041,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 1,
                  "fp_days": 31,
                  "fn_days": 0,
                  "tn_days": 272,
                  "false_alarms_per_year": 37.2,
                  "precision": 0.0312,
                  "recall_days": 1.0,
                  "f1_days": 0.0606,
                  "false_alarm_ratio": 0.9688,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 0,
                  "fp_days": 21,
                  "fn_days": 1,
                  "tn_days": 282,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1,
              "roc_auc": 0.9703,
              "brier": 0.03515,
              "brier_skill_vs_clim": -2.3365,
              "brier_skill_vs_wind": -0.438,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5016,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 1,
                  "fp_days": 10,
                  "fn_days": 0,
                  "tn_days": 293,
                  "false_alarms_per_year": 12.0,
                  "precision": 0.0909,
                  "recall_days": 1.0,
                  "f1_days": 0.1667,
                  "false_alarm_ratio": 0.9091,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.12035,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 1,
                  "fp_days": 31,
                  "fn_days": 0,
                  "tn_days": 272,
                  "false_alarms_per_year": 37.2,
                  "precision": 0.0312,
                  "recall_days": 1.0,
                  "f1_days": 0.0606,
                  "false_alarm_ratio": 0.9688,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "excl1_med": {
            "n_positive_days": 0,
            "n_episodes": 0,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 0,
              "n_episodes": 0,
              "pr_auc": 0.0,
              "roc_auc": 0.5,
              "brier": 0.02284,
              "brier_skill_vs_clim": -1.8493,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 0,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 52.6,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 0,
                  "fp_days": 11,
                  "fn_days": 0,
                  "tn_days": 293,
                  "false_alarms_per_year": 13.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 42.60041,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 0,
                  "fp_days": 32,
                  "fn_days": 0,
                  "tn_days": 272,
                  "false_alarms_per_year": 38.4,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 0,
                  "tn_days": 296,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 0,
                  "fp_days": 21,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 0,
              "n_episodes": 0,
              "pr_auc": 0.0,
              "roc_auc": 0.5,
              "brier": 0.03551,
              "brier_skill_vs_clim": -3.4292,
              "brier_skill_vs_wind": -0.5545,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 0,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5016,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 0,
                  "fp_days": 11,
                  "fn_days": 0,
                  "tn_days": 293,
                  "false_alarms_per_year": 13.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.12035,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 0,
                  "fp_days": 32,
                  "fn_days": 0,
                  "tn_days": 272,
                  "false_alarms_per_year": 38.4,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 0,
                  "tn_days": 296,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 0,
                  "fp_days": 21,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              }
            }
          },
          "all10_med": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.0357,
              "roc_auc": 0.9158,
              "brier": 0.02445,
              "brier_skill_vs_clim": -1.3203,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 52.6,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 0,
                  "fp_days": 11,
                  "fn_days": 1,
                  "tn_days": 292,
                  "false_alarms_per_year": 13.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 42.60041,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 1,
                  "fp_days": 31,
                  "fn_days": 0,
                  "tn_days": 272,
                  "false_alarms_per_year": 37.2,
                  "precision": 0.0312,
                  "recall_days": 1.0,
                  "f1_days": 0.0606,
                  "false_alarm_ratio": 0.9688,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 0,
                  "fp_days": 21,
                  "fn_days": 1,
                  "tn_days": 282,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1,
              "roc_auc": 0.9703,
              "brier": 0.03515,
              "brier_skill_vs_clim": -2.3365,
              "brier_skill_vs_wind": -0.438,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5016,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 1,
                  "fp_days": 10,
                  "fn_days": 0,
                  "tn_days": 293,
                  "false_alarms_per_year": 12.0,
                  "precision": 0.0909,
                  "recall_days": 1.0,
                  "f1_days": 0.1667,
                  "false_alarm_ratio": 0.9091,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.12035,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 1,
                  "fp_days": 31,
                  "fn_days": 0,
                  "tn_days": 272,
                  "false_alarms_per_year": 37.2,
                  "precision": 0.0312,
                  "recall_days": 1.0,
                  "f1_days": 0.0606,
                  "false_alarm_ratio": 0.9688,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "ibge26_med": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.0357,
              "roc_auc": 0.9158,
              "brier": 0.02445,
              "brier_skill_vs_clim": -1.3203,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 52.6,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 0,
                  "fp_days": 11,
                  "fn_days": 1,
                  "tn_days": 292,
                  "false_alarms_per_year": 13.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 42.60041,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 1,
                  "fp_days": 31,
                  "fn_days": 0,
                  "tn_days": 272,
                  "false_alarms_per_year": 37.2,
                  "precision": 0.0312,
                  "recall_days": 1.0,
                  "f1_days": 0.0606,
                  "false_alarm_ratio": 0.9688,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 0,
                  "fp_days": 21,
                  "fn_days": 1,
                  "tn_days": 282,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1,
              "roc_auc": 0.9703,
              "brier": 0.03515,
              "brier_skill_vs_clim": -2.3365,
              "brier_skill_vs_wind": -0.438,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5016,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 1,
                  "fp_days": 10,
                  "fn_days": 0,
                  "tn_days": 293,
                  "false_alarms_per_year": 12.0,
                  "precision": 0.0909,
                  "recall_days": 1.0,
                  "f1_days": 0.1667,
                  "false_alarm_ratio": 0.9091,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.12035,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 1,
                  "fp_days": 31,
                  "fn_days": 0,
                  "tn_days": 272,
                  "false_alarms_per_year": 37.2,
                  "precision": 0.0312,
                  "recall_days": 1.0,
                  "f1_days": 0.0606,
                  "false_alarm_ratio": 0.9688,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "core5_elev_15k": {
            "n_positive_days": 22,
            "n_episodes": 21,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 22,
              "n_episodes": 21,
              "pr_auc": 0.15,
              "roc_auc": 0.5845,
              "brier": 0.07259,
              "brier_skill_vs_clim": -0.0907,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 22,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0641,
                  0.2861
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0521,
                  0.0939
                ],
                "delta_brier_vs_wind_ci95": [
                  0.0,
                  0.0
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 52.6,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 1,
                  "fp_days": 10,
                  "fn_days": 21,
                  "tn_days": 272,
                  "false_alarms_per_year": 12.0,
                  "precision": 0.0909,
                  "recall_days": 0.0455,
                  "f1_days": 0.0606,
                  "false_alarm_ratio": 0.9091,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0476
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 42.60041,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 4,
                  "fp_days": 28,
                  "fn_days": 18,
                  "tn_days": 254,
                  "false_alarms_per_year": 33.6,
                  "precision": 0.125,
                  "recall_days": 0.1818,
                  "f1_days": 0.1481,
                  "false_alarm_ratio": 0.875,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.1905
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 1,
                  "fp_days": 7,
                  "fn_days": 21,
                  "tn_days": 275,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.125,
                  "recall_days": 0.0455,
                  "f1_days": 0.0667,
                  "false_alarm_ratio": 0.875,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0476
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 2,
                  "fp_days": 19,
                  "fn_days": 20,
                  "tn_days": 263,
                  "false_alarms_per_year": 22.8,
                  "precision": 0.0952,
                  "recall_days": 0.0909,
                  "f1_days": 0.093,
                  "false_alarm_ratio": 0.9048,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.0952
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 22,
              "n_episodes": 21,
              "pr_auc": 0.1433,
              "roc_auc": 0.6206,
              "brier": 0.07976,
              "brier_skill_vs_clim": -0.1983,
              "brier_skill_vs_wind": -0.0987,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 22,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0733,
                  0.2855
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  -0.0739,
                  0.0622
                ],
                "brier_ci95": [
                  0.0562,
                  0.1031
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0012,
                  0.0176
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5016,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 3,
                  "fp_days": 8,
                  "fn_days": 19,
                  "tn_days": 274,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.2727,
                  "recall_days": 0.1364,
                  "f1_days": 0.1818,
                  "false_alarm_ratio": 0.7273,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 3,
                  "episodes_caught_any_day": 3,
                  "episode_onset_recall": 0.1429
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.12035,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 5,
                  "fp_days": 27,
                  "fn_days": 17,
                  "tn_days": 255,
                  "false_alarms_per_year": 32.4,
                  "precision": 0.1562,
                  "recall_days": 0.2273,
                  "f1_days": 0.1852,
                  "false_alarm_ratio": 0.8438,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 5,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.2381
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 20,
                  "tn_days": 276,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0909,
                  "f1_days": 0.1333,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.0952
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 5,
                  "fp_days": 16,
                  "fn_days": 17,
                  "tn_days": 266,
                  "false_alarms_per_year": 19.2,
                  "precision": 0.2381,
                  "recall_days": 0.2273,
                  "f1_days": 0.2326,
                  "false_alarm_ratio": 0.7619,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 5,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.2381
                }
              }
            }
          },
          "core5_elev_10k": {
            "n_positive_days": 44,
            "n_episodes": 34,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 44,
              "n_episodes": 34,
              "pr_auc": 0.2127,
              "roc_auc": 0.6074,
              "brier": 0.1272,
              "brier_skill_vs_clim": -0.0215,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 44,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.1257,
                  0.3363
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0945,
                  0.1634
                ],
                "delta_brier_vs_wind_ci95": [
                  0.0,
                  0.0
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 52.6,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 1,
                  "fp_days": 10,
                  "fn_days": 43,
                  "tn_days": 250,
                  "false_alarms_per_year": 12.0,
                  "precision": 0.0909,
                  "recall_days": 0.0227,
                  "f1_days": 0.0364,
                  "false_alarm_ratio": 0.9091,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 42.60041,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 6,
                  "fp_days": 26,
                  "fn_days": 38,
                  "tn_days": 234,
                  "false_alarms_per_year": 31.2,
                  "precision": 0.1875,
                  "recall_days": 0.1364,
                  "f1_days": 0.1579,
                  "false_alarm_ratio": 0.8125,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.1176
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 1,
                  "fp_days": 7,
                  "fn_days": 43,
                  "tn_days": 253,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.125,
                  "recall_days": 0.0227,
                  "f1_days": 0.0385,
                  "false_alarm_ratio": 0.875,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 3,
                  "fp_days": 18,
                  "fn_days": 41,
                  "tn_days": 242,
                  "false_alarms_per_year": 21.6,
                  "precision": 0.1429,
                  "recall_days": 0.0682,
                  "f1_days": 0.0923,
                  "false_alarm_ratio": 0.8571,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 3,
                  "episode_onset_recall": 0.0588
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 44,
              "n_episodes": 34,
              "pr_auc": 0.2491,
              "roc_auc": 0.6869,
              "brier": 0.12869,
              "brier_skill_vs_clim": -0.0334,
              "brier_skill_vs_wind": -0.0117,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 44,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.1632,
                  0.3743
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  -0.0176,
                  0.1004
                ],
                "brier_ci95": [
                  0.0954,
                  0.1663
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0067,
                  0.0111
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5016,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 3,
                  "fp_days": 8,
                  "fn_days": 41,
                  "tn_days": 252,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.2727,
                  "recall_days": 0.0682,
                  "f1_days": 0.1091,
                  "false_alarm_ratio": 0.7273,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 3,
                  "episode_onset_recall": 0.0588
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.12035,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 9,
                  "fp_days": 23,
                  "fn_days": 35,
                  "tn_days": 237,
                  "false_alarms_per_year": 27.6,
                  "precision": 0.2812,
                  "recall_days": 0.2045,
                  "f1_days": 0.2368,
                  "false_alarm_ratio": 0.7188,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 7,
                  "episodes_caught_any_day": 8,
                  "episode_onset_recall": 0.2059
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 42,
                  "tn_days": 254,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0455,
                  "f1_days": 0.0769,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.0294
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 6,
                  "fp_days": 15,
                  "fn_days": 38,
                  "tn_days": 245,
                  "false_alarms_per_year": 18.0,
                  "precision": 0.2857,
                  "recall_days": 0.1364,
                  "f1_days": 0.1846,
                  "false_alarm_ratio": 0.7143,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.1176
                }
              }
            }
          },
          "ibge26_elev_15k": {
            "n_positive_days": 26,
            "n_episodes": 23,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 26,
              "n_episodes": 23,
              "pr_auc": 0.1999,
              "roc_auc": 0.6333,
              "brier": 0.07861,
              "brier_skill_vs_clim": -0.0157,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 26,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0971,
                  0.3634
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0555,
                  0.103
                ],
                "delta_brier_vs_wind_ci95": [
                  0.0,
                  0.0
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 52.6,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 2,
                  "fp_days": 9,
                  "fn_days": 24,
                  "tn_days": 269,
                  "false_alarms_per_year": 10.8,
                  "precision": 0.1818,
                  "recall_days": 0.0769,
                  "f1_days": 0.1081,
                  "false_alarm_ratio": 0.8182,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.087
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 42.60041,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 6,
                  "fp_days": 26,
                  "fn_days": 20,
                  "tn_days": 252,
                  "false_alarms_per_year": 31.2,
                  "precision": 0.1875,
                  "recall_days": 0.2308,
                  "f1_days": 0.2069,
                  "false_alarm_ratio": 0.8125,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 5,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.2174
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 24,
                  "tn_days": 272,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0769,
                  "f1_days": 0.1176,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.087
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 3,
                  "fp_days": 18,
                  "fn_days": 23,
                  "tn_days": 260,
                  "false_alarms_per_year": 21.6,
                  "precision": 0.1429,
                  "recall_days": 0.1154,
                  "f1_days": 0.1277,
                  "false_alarm_ratio": 0.8571,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 3,
                  "episodes_caught_any_day": 3,
                  "episode_onset_recall": 0.1304
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 26,
              "n_episodes": 23,
              "pr_auc": 0.1951,
              "roc_auc": 0.6496,
              "brier": 0.08387,
              "brier_skill_vs_clim": -0.0836,
              "brier_skill_vs_wind": -0.0668,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 26,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0991,
                  0.3577
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  -0.0742,
                  0.0664
                ],
                "brier_ci95": [
                  0.0582,
                  0.1105
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0029,
                  0.0151
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5016,
                  "alerts_fired": 11,
                  "alerts_per_year": 13.2,
                  "tp_days": 4,
                  "fp_days": 7,
                  "fn_days": 22,
                  "tn_days": 271,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.3636,
                  "recall_days": 0.1538,
                  "f1_days": 0.2162,
                  "false_alarm_ratio": 0.6364,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.1739
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.12035,
                  "alerts_fired": 32,
                  "alerts_per_year": 38.4,
                  "tp_days": 8,
                  "fp_days": 24,
                  "fn_days": 18,
                  "tn_days": 254,
                  "false_alarms_per_year": 28.8,
                  "precision": 0.25,
                  "recall_days": 0.3077,
                  "f1_days": 0.2759,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 7,
                  "episodes_caught_any_day": 7,
                  "episode_onset_recall": 0.3043
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 24,
                  "tn_days": 272,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0769,
                  "f1_days": 0.1176,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.087
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 7,
                  "fp_days": 14,
                  "fn_days": 19,
                  "tn_days": 264,
                  "false_alarms_per_year": 16.8,
                  "precision": 0.3333,
                  "recall_days": 0.2692,
                  "f1_days": 0.2979,
                  "false_alarm_ratio": 0.6667,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 6,
                  "episodes_caught_any_day": 6,
                  "episode_onset_recall": 0.2609
                }
              }
            }
          }
        }
      },
      "elev10k_24h": {
        "lead_days": 1,
        "lead_hours": 24,
        "target_col": "y_elev10k_core5",
        "target_name": "CHARTER_10K_CHI",
        "train_window": "2024-01-20..2025-12-31",
        "test_window": "2026-01-01..2026-10-31",
        "selected_hyperparams_from_train_cv": {
          "ridge_alpha": 300.0,
          "ridge_soil_alpha": 300.0,
          "logreg_alpha": 100.0
        },
        "train_oof": {
          "BASE_CLIM": {
            "label": "Seasonal Climatology (No Weather)",
            "n_days": 712,
            "n_positive_days": 121,
            "n_episodes": 84,
            "pr_auc": 0.2313,
            "roc_auc": 0.6109,
            "brier": 0.13973,
            "brier_skill_vs_clim": 0.0,
            "brier_skill_vs_wind": -0.0585,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 121,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.1802,
                0.2915
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.2059,
                -0.0101
              ],
              "brier_ci95": [
                0.117,
                0.1643
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0012,
                0.018
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.21875,
                "alerts_fired": 57,
                "alerts_per_year": 29.2,
                "tp_days": 16,
                "fp_days": 41,
                "fn_days": 105,
                "tn_days": 550,
                "false_alarms_per_year": 21.0,
                "precision": 0.2807,
                "recall_days": 0.1322,
                "f1_days": 0.1798,
                "false_alarm_ratio": 0.7193,
                "episodes_total": 84,
                "episodes_caught_at_onset": 11,
                "episodes_caught_any_day": 11,
                "episode_onset_recall": 0.131
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.21875,
                "alerts_fired": 57,
                "alerts_per_year": 29.2,
                "tp_days": 16,
                "fp_days": 41,
                "fn_days": 105,
                "tn_days": 550,
                "false_alarms_per_year": 21.0,
                "precision": 0.2807,
                "recall_days": 0.1322,
                "f1_days": 0.1798,
                "false_alarm_ratio": 0.7193,
                "episodes_total": 84,
                "episodes_caught_at_onset": 11,
                "episodes_caught_any_day": 11,
                "episode_onset_recall": 0.131
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 3,
                "fp_days": 16,
                "fn_days": 118,
                "tn_days": 575,
                "false_alarms_per_year": 8.2,
                "precision": 0.1579,
                "recall_days": 0.0248,
                "f1_days": 0.0429,
                "false_alarm_ratio": 0.8421,
                "episodes_total": 84,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.0357
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 16,
                "fp_days": 33,
                "fn_days": 105,
                "tn_days": 558,
                "false_alarms_per_year": 16.9,
                "precision": 0.3265,
                "recall_days": 0.1322,
                "f1_days": 0.1882,
                "false_alarm_ratio": 0.6735,
                "episodes_total": 84,
                "episodes_caught_at_onset": 11,
                "episodes_caught_any_day": 11,
                "episode_onset_recall": 0.131
              }
            }
          },
          "BASE_WIND": {
            "label": "Simple Wind-Only Rule (GFS 24h Gust)",
            "n_days": 712,
            "n_positive_days": 121,
            "n_episodes": 84,
            "pr_auc": 0.3332,
            "roc_auc": 0.617,
            "brier": 0.13201,
            "brier_skill_vs_clim": 0.0553,
            "brier_skill_vs_wind": 0.0,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 121,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.2431,
                0.4378
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0,
                0.0
              ],
              "brier_ci95": [
                0.1117,
                0.153
              ],
              "delta_brier_vs_wind_ci95": [
                0.0,
                0.0
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 50.98727,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 12,
                "fp_days": 8,
                "fn_days": 109,
                "tn_days": 583,
                "false_alarms_per_year": 4.1,
                "precision": 0.6,
                "recall_days": 0.0992,
                "f1_days": 0.1702,
                "false_alarm_ratio": 0.4,
                "episodes_total": 84,
                "episodes_caught_at_onset": 7,
                "episodes_caught_any_day": 10,
                "episode_onset_recall": 0.0833
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 41.53388,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 22,
                "fp_days": 27,
                "fn_days": 99,
                "tn_days": 564,
                "false_alarms_per_year": 13.9,
                "precision": 0.449,
                "recall_days": 0.1818,
                "f1_days": 0.2588,
                "false_alarm_ratio": 0.551,
                "episodes_total": 84,
                "episodes_caught_at_onset": 12,
                "episodes_caught_any_day": 16,
                "episode_onset_recall": 0.1429
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 11,
                "fp_days": 8,
                "fn_days": 110,
                "tn_days": 583,
                "false_alarms_per_year": 4.1,
                "precision": 0.5789,
                "recall_days": 0.0909,
                "f1_days": 0.1571,
                "false_alarm_ratio": 0.4211,
                "episodes_total": 84,
                "episodes_caught_at_onset": 6,
                "episodes_caught_any_day": 9,
                "episode_onset_recall": 0.0714
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 22,
                "fp_days": 27,
                "fn_days": 99,
                "tn_days": 564,
                "false_alarms_per_year": 13.9,
                "precision": 0.449,
                "recall_days": 0.1818,
                "f1_days": 0.2588,
                "false_alarm_ratio": 0.551,
                "episodes_total": 84,
                "episodes_caught_at_onset": 12,
                "episodes_caught_any_day": 16,
                "episode_onset_recall": 0.1429
              }
            }
          },
          "MODEL_SEVERITY": {
            "label": "Physics Severity Ridge (GFS+ICON+CAPE+API, 24h)",
            "n_days": 712,
            "n_positive_days": 121,
            "n_episodes": 84,
            "pr_auc": 0.4031,
            "roc_auc": 0.7337,
            "brier": 0.12682,
            "brier_skill_vs_clim": 0.0923,
            "brier_skill_vs_wind": 0.0393,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 121,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.3171,
                0.5118
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0165,
                0.1334
              ],
              "brier_ci95": [
                0.1069,
                0.1462
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0115,
                0.0005
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.5526,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 10,
                "fp_days": 10,
                "fn_days": 111,
                "tn_days": 581,
                "false_alarms_per_year": 5.1,
                "precision": 0.5,
                "recall_days": 0.0826,
                "f1_days": 0.1418,
                "false_alarm_ratio": 0.5,
                "episodes_total": 84,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 9,
                "episode_onset_recall": 0.0595
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.11872,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 24,
                "fp_days": 25,
                "fn_days": 97,
                "tn_days": 566,
                "false_alarms_per_year": 12.8,
                "precision": 0.4898,
                "recall_days": 0.1983,
                "f1_days": 0.2824,
                "false_alarm_ratio": 0.5102,
                "episodes_total": 84,
                "episodes_caught_at_onset": 15,
                "episodes_caught_any_day": 20,
                "episode_onset_recall": 0.1786
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 10,
                "fp_days": 9,
                "fn_days": 111,
                "tn_days": 582,
                "false_alarms_per_year": 4.6,
                "precision": 0.5263,
                "recall_days": 0.0826,
                "f1_days": 0.1429,
                "false_alarm_ratio": 0.4737,
                "episodes_total": 84,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 9,
                "episode_onset_recall": 0.0595
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 24,
                "fp_days": 25,
                "fn_days": 97,
                "tn_days": 566,
                "false_alarms_per_year": 12.8,
                "precision": 0.4898,
                "recall_days": 0.1983,
                "f1_days": 0.2824,
                "false_alarm_ratio": 0.5102,
                "episodes_total": 84,
                "episodes_caught_at_onset": 15,
                "episodes_caught_any_day": 20,
                "episode_onset_recall": 0.1786
              }
            }
          },
          "MODEL_SEVERITY_SOIL": {
            "label": "Ablation: Ridge + True ERA5 Soil (24h)",
            "n_days": 712,
            "n_positive_days": 121,
            "n_episodes": 84,
            "pr_auc": 0.4041,
            "roc_auc": 0.7338,
            "brier": 0.12682,
            "brier_skill_vs_clim": 0.0923,
            "brier_skill_vs_wind": 0.0393,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 121,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.3188,
                0.5121
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0172,
                0.1349
              ],
              "brier_ci95": [
                0.1068,
                0.1462
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0115,
                0.0004
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.54466,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 10,
                "fp_days": 10,
                "fn_days": 111,
                "tn_days": 581,
                "false_alarms_per_year": 5.1,
                "precision": 0.5,
                "recall_days": 0.0826,
                "f1_days": 0.1418,
                "false_alarm_ratio": 0.5,
                "episodes_total": 84,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 9,
                "episode_onset_recall": 0.0595
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.14098,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 23,
                "fp_days": 26,
                "fn_days": 98,
                "tn_days": 565,
                "false_alarms_per_year": 13.3,
                "precision": 0.4694,
                "recall_days": 0.1901,
                "f1_days": 0.2706,
                "false_alarm_ratio": 0.5306,
                "episodes_total": 84,
                "episodes_caught_at_onset": 14,
                "episodes_caught_any_day": 19,
                "episode_onset_recall": 0.1667
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 10,
                "fp_days": 9,
                "fn_days": 111,
                "tn_days": 582,
                "false_alarms_per_year": 4.6,
                "precision": 0.5263,
                "recall_days": 0.0826,
                "f1_days": 0.1429,
                "false_alarm_ratio": 0.4737,
                "episodes_total": 84,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 9,
                "episode_onset_recall": 0.0595
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 23,
                "fp_days": 26,
                "fn_days": 98,
                "tn_days": 565,
                "false_alarms_per_year": 13.3,
                "precision": 0.4694,
                "recall_days": 0.1901,
                "f1_days": 0.2706,
                "false_alarm_ratio": 0.5306,
                "episodes_total": 84,
                "episodes_caught_at_onset": 14,
                "episodes_caught_any_day": 19,
                "episode_onset_recall": 0.1667
              }
            }
          },
          "MODEL_LOGREG": {
            "label": "L2 Logistic Regression (GFS+ICON+CAPE+API, 24h)",
            "n_days": 712,
            "n_positive_days": 121,
            "n_episodes": 84,
            "pr_auc": 0.3929,
            "roc_auc": 0.7439,
            "brier": 0.12723,
            "brier_skill_vs_clim": 0.0895,
            "brier_skill_vs_wind": 0.0362,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 121,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.3104,
                0.5019
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0047,
                0.1382
              ],
              "brier_ci95": [
                0.1083,
                0.1459
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0122,
                0.0016
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.5566,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 9,
                "fp_days": 11,
                "fn_days": 112,
                "tn_days": 580,
                "false_alarms_per_year": 5.6,
                "precision": 0.45,
                "recall_days": 0.0744,
                "f1_days": 0.1277,
                "false_alarm_ratio": 0.55,
                "episodes_total": 84,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 8,
                "episode_onset_recall": 0.0595
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.3542,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 22,
                "fp_days": 27,
                "fn_days": 99,
                "tn_days": 564,
                "false_alarms_per_year": 13.9,
                "precision": 0.449,
                "recall_days": 0.1818,
                "f1_days": 0.2588,
                "false_alarm_ratio": 0.551,
                "episodes_total": 84,
                "episodes_caught_at_onset": 14,
                "episodes_caught_any_day": 18,
                "episode_onset_recall": 0.1667
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 8,
                "fp_days": 11,
                "fn_days": 113,
                "tn_days": 580,
                "false_alarms_per_year": 5.6,
                "precision": 0.4211,
                "recall_days": 0.0661,
                "f1_days": 0.1143,
                "false_alarm_ratio": 0.5789,
                "episodes_total": 84,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 7,
                "episode_onset_recall": 0.0476
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 22,
                "fp_days": 27,
                "fn_days": 99,
                "tn_days": 564,
                "false_alarms_per_year": 13.9,
                "precision": 0.449,
                "recall_days": 0.1818,
                "f1_days": 0.2588,
                "false_alarm_ratio": 0.551,
                "episodes_total": 84,
                "episodes_caught_at_onset": 14,
                "episodes_caught_any_day": 18,
                "episode_onset_recall": 0.1667
              }
            }
          },
          "MODEL_HGB": {
            "label": "Shallow Gradient Boosting (GFS+ICON+CAPE+API, 24h)",
            "n_days": 712,
            "n_positive_days": 121,
            "n_episodes": 84,
            "pr_auc": 0.3844,
            "roc_auc": 0.7435,
            "brier": 0.12656,
            "brier_skill_vs_clim": 0.0942,
            "brier_skill_vs_wind": 0.0412,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 121,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.3085,
                0.4994
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.021,
                0.1448
              ],
              "brier_ci95": [
                0.1053,
                0.147
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0137,
                0.002
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.55758,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 12,
                "fp_days": 8,
                "fn_days": 109,
                "tn_days": 583,
                "false_alarms_per_year": 4.1,
                "precision": 0.6,
                "recall_days": 0.0992,
                "f1_days": 0.1702,
                "false_alarm_ratio": 0.4,
                "episodes_total": 84,
                "episodes_caught_at_onset": 8,
                "episodes_caught_any_day": 12,
                "episode_onset_recall": 0.0952
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.12774,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 23,
                "fp_days": 26,
                "fn_days": 98,
                "tn_days": 565,
                "false_alarms_per_year": 13.3,
                "precision": 0.4694,
                "recall_days": 0.1901,
                "f1_days": 0.2706,
                "false_alarm_ratio": 0.5306,
                "episodes_total": 84,
                "episodes_caught_at_onset": 16,
                "episodes_caught_any_day": 19,
                "episode_onset_recall": 0.1905
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 19,
                "alerts_fired": 19,
                "alerts_per_year": 9.7,
                "tp_days": 12,
                "fp_days": 7,
                "fn_days": 109,
                "tn_days": 584,
                "false_alarms_per_year": 3.6,
                "precision": 0.6316,
                "recall_days": 0.0992,
                "f1_days": 0.1714,
                "false_alarm_ratio": 0.3684,
                "episodes_total": 84,
                "episodes_caught_at_onset": 8,
                "episodes_caught_any_day": 12,
                "episode_onset_recall": 0.0952
              },
              "top_25_per_year": {
                "exact_k_alerts": 49,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 23,
                "fp_days": 26,
                "fn_days": 98,
                "tn_days": 565,
                "false_alarms_per_year": 13.3,
                "precision": 0.4694,
                "recall_days": 0.1901,
                "f1_days": 0.2706,
                "false_alarm_ratio": 0.5306,
                "episodes_total": 84,
                "episodes_caught_at_onset": 16,
                "episodes_caught_any_day": 19,
                "episode_onset_recall": 0.1905
              }
            }
          }
        },
        "test_2026": {
          "BASE_CLIM": {
            "label": "Seasonal Climatology (No Weather)",
            "n_days": 304,
            "n_positive_days": 44,
            "n_episodes": 34,
            "pr_auc": 0.222,
            "roc_auc": 0.6699,
            "brier": 0.11981,
            "brier_skill_vs_clim": 0.0,
            "brier_skill_vs_wind": 0.0523,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 44,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.1389,
                0.3463
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.1001,
                0.1147
              ],
              "brier_ci95": [
                0.0889,
                0.1527
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0194,
                0.0051
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.21875,
                "alerts_fired": 28,
                "alerts_per_year": 33.6,
                "tp_days": 2,
                "fp_days": 26,
                "fn_days": 42,
                "tn_days": 234,
                "false_alarms_per_year": 31.2,
                "precision": 0.0714,
                "recall_days": 0.0455,
                "f1_days": 0.0556,
                "false_alarm_ratio": 0.9286,
                "episodes_total": 34,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.0588
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.21875,
                "alerts_fired": 28,
                "alerts_per_year": 33.6,
                "tp_days": 2,
                "fp_days": 26,
                "fn_days": 42,
                "tn_days": 234,
                "false_alarms_per_year": 31.2,
                "precision": 0.0714,
                "recall_days": 0.0455,
                "f1_days": 0.0556,
                "false_alarm_ratio": 0.9286,
                "episodes_total": 34,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.0588
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 0,
                "fp_days": 8,
                "fn_days": 44,
                "tn_days": 252,
                "false_alarms_per_year": 9.6,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 34,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 0,
                "fp_days": 21,
                "fn_days": 44,
                "tn_days": 239,
                "false_alarms_per_year": 25.2,
                "precision": 0.0,
                "recall_days": 0.0,
                "f1_days": 0.0,
                "false_alarm_ratio": 1.0,
                "episodes_total": 34,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 0,
                "episode_onset_recall": 0.0
              }
            }
          },
          "BASE_WIND": {
            "label": "Simple Wind-Only Rule (GFS 24h Gust)",
            "n_days": 304,
            "n_positive_days": 44,
            "n_episodes": 34,
            "pr_auc": 0.2166,
            "roc_auc": 0.625,
            "brier": 0.12642,
            "brier_skill_vs_clim": -0.0552,
            "brier_skill_vs_wind": 0.0,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 44,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.1322,
                0.3365
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0,
                0.0
              ],
              "brier_ci95": [
                0.0994,
                0.156
              ],
              "delta_brier_vs_wind_ci95": [
                0.0,
                0.0
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 50.98727,
                "alerts_fired": 7,
                "alerts_per_year": 8.4,
                "tp_days": 1,
                "fp_days": 6,
                "fn_days": 43,
                "tn_days": 254,
                "false_alarms_per_year": 7.2,
                "precision": 0.1429,
                "recall_days": 0.0227,
                "f1_days": 0.0392,
                "false_alarm_ratio": 0.8571,
                "episodes_total": 34,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 0.0
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 41.53388,
                "alerts_fired": 29,
                "alerts_per_year": 34.8,
                "tp_days": 6,
                "fp_days": 23,
                "fn_days": 38,
                "tn_days": 237,
                "false_alarms_per_year": 27.6,
                "precision": 0.2069,
                "recall_days": 0.1364,
                "f1_days": 0.1644,
                "false_alarm_ratio": 0.7931,
                "episodes_total": 34,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 5,
                "episode_onset_recall": 0.1176
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 1,
                "fp_days": 7,
                "fn_days": 43,
                "tn_days": 253,
                "false_alarms_per_year": 8.4,
                "precision": 0.125,
                "recall_days": 0.0227,
                "f1_days": 0.0385,
                "false_alarm_ratio": 0.875,
                "episodes_total": 34,
                "episodes_caught_at_onset": 0,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 0.0
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 5,
                "fp_days": 16,
                "fn_days": 39,
                "tn_days": 244,
                "false_alarms_per_year": 19.2,
                "precision": 0.2381,
                "recall_days": 0.1136,
                "f1_days": 0.1538,
                "false_alarm_ratio": 0.7619,
                "episodes_total": 34,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.0882
              }
            }
          },
          "MODEL_SEVERITY": {
            "label": "Physics Severity Ridge (GFS+ICON+CAPE+API, 24h)",
            "n_days": 304,
            "n_positive_days": 44,
            "n_episodes": 34,
            "pr_auc": 0.2515,
            "roc_auc": 0.6838,
            "brier": 0.12354,
            "brier_skill_vs_clim": -0.0311,
            "brier_skill_vs_wind": 0.0228,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 44,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.153,
                0.396
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0112,
                0.1005
              ],
              "brier_ci95": [
                0.0957,
                0.1537
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0106,
                0.0052
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.5526,
                "alerts_fired": 6,
                "alerts_per_year": 7.2,
                "tp_days": 2,
                "fp_days": 4,
                "fn_days": 42,
                "tn_days": 256,
                "false_alarms_per_year": 4.8,
                "precision": 0.3333,
                "recall_days": 0.0455,
                "f1_days": 0.08,
                "false_alarm_ratio": 0.6667,
                "episodes_total": 34,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.0294
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.11872,
                "alerts_fired": 18,
                "alerts_per_year": 21.6,
                "tp_days": 6,
                "fp_days": 12,
                "fn_days": 38,
                "tn_days": 248,
                "false_alarms_per_year": 14.4,
                "precision": 0.3333,
                "recall_days": 0.1364,
                "f1_days": 0.1935,
                "false_alarm_ratio": 0.6667,
                "episodes_total": 34,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 5,
                "episode_onset_recall": 0.1176
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 2,
                "fp_days": 6,
                "fn_days": 42,
                "tn_days": 254,
                "false_alarms_per_year": 7.2,
                "precision": 0.25,
                "recall_days": 0.0455,
                "f1_days": 0.0769,
                "false_alarm_ratio": 0.75,
                "episodes_total": 34,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.0294
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 6,
                "fp_days": 15,
                "fn_days": 38,
                "tn_days": 245,
                "false_alarms_per_year": 18.0,
                "precision": 0.2857,
                "recall_days": 0.1364,
                "f1_days": 0.1846,
                "false_alarm_ratio": 0.7143,
                "episodes_total": 34,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 5,
                "episode_onset_recall": 0.1176
              }
            }
          },
          "MODEL_SEVERITY_SOIL": {
            "label": "Ablation: Ridge + True ERA5 Soil (24h)",
            "n_days": 304,
            "n_positive_days": 44,
            "n_episodes": 34,
            "pr_auc": 0.2513,
            "roc_auc": 0.682,
            "brier": 0.12348,
            "brier_skill_vs_clim": -0.0306,
            "brier_skill_vs_wind": 0.0233,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 44,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.1519,
                0.3962
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0118,
                0.1001
              ],
              "brier_ci95": [
                0.0956,
                0.1539
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0107,
                0.0051
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.54466,
                "alerts_fired": 6,
                "alerts_per_year": 7.2,
                "tp_days": 2,
                "fp_days": 4,
                "fn_days": 42,
                "tn_days": 256,
                "false_alarms_per_year": 4.8,
                "precision": 0.3333,
                "recall_days": 0.0455,
                "f1_days": 0.08,
                "false_alarm_ratio": 0.6667,
                "episodes_total": 34,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.0294
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.14098,
                "alerts_fired": 17,
                "alerts_per_year": 20.4,
                "tp_days": 6,
                "fp_days": 11,
                "fn_days": 38,
                "tn_days": 249,
                "false_alarms_per_year": 13.2,
                "precision": 0.3529,
                "recall_days": 0.1364,
                "f1_days": 0.1967,
                "false_alarm_ratio": 0.6471,
                "episodes_total": 34,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 5,
                "episode_onset_recall": 0.1176
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 3,
                "fp_days": 5,
                "fn_days": 41,
                "tn_days": 255,
                "false_alarms_per_year": 6.0,
                "precision": 0.375,
                "recall_days": 0.0682,
                "f1_days": 0.1154,
                "false_alarm_ratio": 0.625,
                "episodes_total": 34,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.0588
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 6,
                "fp_days": 15,
                "fn_days": 38,
                "tn_days": 245,
                "false_alarms_per_year": 18.0,
                "precision": 0.2857,
                "recall_days": 0.1364,
                "f1_days": 0.1846,
                "false_alarm_ratio": 0.7143,
                "episodes_total": 34,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 5,
                "episode_onset_recall": 0.1176
              }
            }
          },
          "MODEL_LOGREG": {
            "label": "L2 Logistic Regression (GFS+ICON+CAPE+API, 24h)",
            "n_days": 304,
            "n_positive_days": 44,
            "n_episodes": 34,
            "pr_auc": 0.2748,
            "roc_auc": 0.6826,
            "brier": 0.12008,
            "brier_skill_vs_clim": -0.0023,
            "brier_skill_vs_wind": 0.0502,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 44,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.1664,
                0.4306
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0049,
                0.1564
              ],
              "brier_ci95": [
                0.0933,
                0.1501
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0155,
                0.0028
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.5566,
                "alerts_fired": 4,
                "alerts_per_year": 4.8,
                "tp_days": 2,
                "fp_days": 2,
                "fn_days": 42,
                "tn_days": 258,
                "false_alarms_per_year": 2.4,
                "precision": 0.5,
                "recall_days": 0.0455,
                "f1_days": 0.0833,
                "false_alarm_ratio": 0.5,
                "episodes_total": 34,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.0294
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.3542,
                "alerts_fired": 20,
                "alerts_per_year": 24.0,
                "tp_days": 8,
                "fp_days": 12,
                "fn_days": 36,
                "tn_days": 248,
                "false_alarms_per_year": 14.4,
                "precision": 0.4,
                "recall_days": 0.1818,
                "f1_days": 0.25,
                "false_alarm_ratio": 0.6,
                "episodes_total": 34,
                "episodes_caught_at_onset": 6,
                "episodes_caught_any_day": 7,
                "episode_onset_recall": 0.1765
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 4,
                "fp_days": 4,
                "fn_days": 40,
                "tn_days": 256,
                "false_alarms_per_year": 4.8,
                "precision": 0.5,
                "recall_days": 0.0909,
                "f1_days": 0.1538,
                "false_alarm_ratio": 0.5,
                "episodes_total": 34,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.0882
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 8,
                "fp_days": 13,
                "fn_days": 36,
                "tn_days": 247,
                "false_alarms_per_year": 15.6,
                "precision": 0.381,
                "recall_days": 0.1818,
                "f1_days": 0.2462,
                "false_alarm_ratio": 0.619,
                "episodes_total": 34,
                "episodes_caught_at_onset": 6,
                "episodes_caught_any_day": 7,
                "episode_onset_recall": 0.1765
              }
            }
          },
          "MODEL_HGB": {
            "label": "Shallow Gradient Boosting (GFS+ICON+CAPE+API, 24h)",
            "n_days": 304,
            "n_positive_days": 44,
            "n_episodes": 34,
            "pr_auc": 0.2719,
            "roc_auc": 0.6949,
            "brier": 0.12815,
            "brier_skill_vs_clim": -0.0696,
            "brier_skill_vs_wind": -0.0136,
            "bootstrap_95ci": {
              "insufficient_positives": false,
              "n_positives": 44,
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.1662,
                0.3849
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0223,
                0.1151
              ],
              "brier_ci95": [
                0.0989,
                0.163
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0078,
                0.0138
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.55758,
                "alerts_fired": 11,
                "alerts_per_year": 13.2,
                "tp_days": 3,
                "fp_days": 8,
                "fn_days": 41,
                "tn_days": 252,
                "false_alarms_per_year": 9.6,
                "precision": 0.2727,
                "recall_days": 0.0682,
                "f1_days": 0.1091,
                "false_alarm_ratio": 0.7273,
                "episodes_total": 34,
                "episodes_caught_at_onset": 2,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.0588
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.12774,
                "alerts_fired": 18,
                "alerts_per_year": 21.6,
                "tp_days": 6,
                "fp_days": 12,
                "fn_days": 38,
                "tn_days": 248,
                "false_alarms_per_year": 14.4,
                "precision": 0.3333,
                "recall_days": 0.1364,
                "f1_days": 0.1935,
                "false_alarm_ratio": 0.6667,
                "episodes_total": 34,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 6,
                "episode_onset_recall": 0.1471
              }
            },
            "matched_budget_tiers": {
              "top_10_per_year": {
                "exact_k_alerts": 8,
                "alerts_fired": 8,
                "alerts_per_year": 9.6,
                "tp_days": 2,
                "fp_days": 6,
                "fn_days": 42,
                "tn_days": 254,
                "false_alarms_per_year": 7.2,
                "precision": 0.25,
                "recall_days": 0.0455,
                "f1_days": 0.0769,
                "false_alarm_ratio": 0.75,
                "episodes_total": 34,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 2,
                "episode_onset_recall": 0.0294
              },
              "top_25_per_year": {
                "exact_k_alerts": 21,
                "alerts_fired": 21,
                "alerts_per_year": 25.2,
                "tp_days": 6,
                "fp_days": 15,
                "fn_days": 38,
                "tn_days": 245,
                "false_alarms_per_year": 18.0,
                "precision": 0.2857,
                "recall_days": 0.1364,
                "f1_days": 0.1846,
                "false_alarm_ratio": 0.7143,
                "episodes_total": 34,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 6,
                "episode_onset_recall": 0.1471
              }
            }
          }
        },
        "test_2026_geo_sensitivity": {
          "core5_med": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.05,
              "roc_auc": 0.9373,
              "brier": 0.04158,
              "brier_skill_vs_clim": -0.885,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 0,
                  "fp_days": 7,
                  "fn_days": 1,
                  "tn_days": 296,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 1,
                  "fp_days": 28,
                  "fn_days": 0,
                  "tn_days": 275,
                  "false_alarms_per_year": 33.6,
                  "precision": 0.0345,
                  "recall_days": 1.0,
                  "f1_days": 0.0667,
                  "false_alarm_ratio": 0.9655,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1111,
              "roc_auc": 0.9736,
              "brier": 0.04361,
              "brier_skill_vs_clim": -0.9773,
              "brier_skill_vs_wind": -0.0489,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 0,
                  "fp_days": 6,
                  "fn_days": 1,
                  "tn_days": 297,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 1,
                  "fp_days": 17,
                  "fn_days": 0,
                  "tn_days": 286,
                  "false_alarms_per_year": 20.4,
                  "precision": 0.0556,
                  "recall_days": 1.0,
                  "f1_days": 0.1053,
                  "false_alarm_ratio": 0.9444,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "excl1_med": {
            "n_positive_days": 0,
            "n_episodes": 0,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 0,
              "n_episodes": 0,
              "pr_auc": 0.0,
              "roc_auc": 0.5,
              "brier": 0.04071,
              "brier_skill_vs_clim": -1.037,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 0,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 0,
                  "fp_days": 7,
                  "fn_days": 0,
                  "tn_days": 297,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 0,
                  "fp_days": 29,
                  "fn_days": 0,
                  "tn_days": 275,
                  "false_alarms_per_year": 34.8,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 0,
                  "tn_days": 296,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 0,
                  "fp_days": 21,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 0,
              "n_episodes": 0,
              "pr_auc": 0.0,
              "roc_auc": 0.5,
              "brier": 0.0441,
              "brier_skill_vs_clim": -1.2068,
              "brier_skill_vs_wind": -0.0834,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 0,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 0,
                  "fp_days": 6,
                  "fn_days": 0,
                  "tn_days": 298,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 0,
                  "fp_days": 18,
                  "fn_days": 0,
                  "tn_days": 286,
                  "false_alarms_per_year": 21.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 0,
                  "tn_days": 296,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 0,
                  "fp_days": 21,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 0,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                }
              }
            }
          },
          "all10_med": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.05,
              "roc_auc": 0.9373,
              "brier": 0.04158,
              "brier_skill_vs_clim": -0.885,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 0,
                  "fp_days": 7,
                  "fn_days": 1,
                  "tn_days": 296,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 1,
                  "fp_days": 28,
                  "fn_days": 0,
                  "tn_days": 275,
                  "false_alarms_per_year": 33.6,
                  "precision": 0.0345,
                  "recall_days": 1.0,
                  "f1_days": 0.0667,
                  "false_alarm_ratio": 0.9655,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1111,
              "roc_auc": 0.9736,
              "brier": 0.04361,
              "brier_skill_vs_clim": -0.9773,
              "brier_skill_vs_wind": -0.0489,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 0,
                  "fp_days": 6,
                  "fn_days": 1,
                  "tn_days": 297,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 1,
                  "fp_days": 17,
                  "fn_days": 0,
                  "tn_days": 286,
                  "false_alarms_per_year": 20.4,
                  "precision": 0.0556,
                  "recall_days": 1.0,
                  "f1_days": 0.1053,
                  "false_alarm_ratio": 0.9444,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "ibge26_med": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.05,
              "roc_auc": 0.9373,
              "brier": 0.04158,
              "brier_skill_vs_clim": -0.885,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 0,
                  "fp_days": 7,
                  "fn_days": 1,
                  "tn_days": 296,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 1,
                  "fp_days": 28,
                  "fn_days": 0,
                  "tn_days": 275,
                  "false_alarms_per_year": 33.6,
                  "precision": 0.0345,
                  "recall_days": 1.0,
                  "f1_days": 0.0667,
                  "false_alarm_ratio": 0.9655,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1111,
              "roc_auc": 0.9736,
              "brier": 0.04361,
              "brier_skill_vs_clim": -0.9773,
              "brier_skill_vs_wind": -0.0489,
              "bootstrap_95ci": {
                "insufficient_positives": true,
                "n_positives": 1,
                "block_len_days": 7,
                "n_valid_draws": 0,
                "pr_auc_ci95": [
                  null,
                  null
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  null,
                  null
                ],
                "brier_ci95": [
                  null,
                  null
                ],
                "delta_brier_vs_wind_ci95": [
                  null,
                  null
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 0,
                  "fp_days": 6,
                  "fn_days": 1,
                  "tn_days": 297,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 1,
                  "fp_days": 17,
                  "fn_days": 0,
                  "tn_days": 286,
                  "false_alarms_per_year": 20.4,
                  "precision": 0.0556,
                  "recall_days": 1.0,
                  "f1_days": 0.1053,
                  "false_alarm_ratio": 0.9444,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 0,
                  "fp_days": 8,
                  "fn_days": 1,
                  "tn_days": 295,
                  "false_alarms_per_year": 9.6,
                  "precision": 0.0,
                  "recall_days": 0.0,
                  "f1_days": 0.0,
                  "false_alarm_ratio": 1.0,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 0,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 1,
                  "fp_days": 20,
                  "fn_days": 0,
                  "tn_days": 283,
                  "false_alarms_per_year": 24.0,
                  "precision": 0.0476,
                  "recall_days": 1.0,
                  "f1_days": 0.0909,
                  "false_alarm_ratio": 0.9524,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "core5_elev_15k": {
            "n_positive_days": 22,
            "n_episodes": 21,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 22,
              "n_episodes": 21,
              "pr_auc": 0.1552,
              "roc_auc": 0.5988,
              "brier": 0.08077,
              "brier_skill_vs_clim": -0.1547,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 22,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0628,
                  0.3059
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0634,
                  0.099
                ],
                "delta_brier_vs_wind_ci95": [
                  0.0,
                  0.0
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 1,
                  "fp_days": 6,
                  "fn_days": 21,
                  "tn_days": 276,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.1429,
                  "recall_days": 0.0455,
                  "f1_days": 0.069,
                  "false_alarm_ratio": 0.8571,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0476
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 4,
                  "fp_days": 25,
                  "fn_days": 18,
                  "tn_days": 257,
                  "false_alarms_per_year": 30.0,
                  "precision": 0.1379,
                  "recall_days": 0.1818,
                  "f1_days": 0.1569,
                  "false_alarm_ratio": 0.8621,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.1905
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 1,
                  "fp_days": 7,
                  "fn_days": 21,
                  "tn_days": 275,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.125,
                  "recall_days": 0.0455,
                  "f1_days": 0.0667,
                  "false_alarm_ratio": 0.875,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0476
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 4,
                  "fp_days": 17,
                  "fn_days": 18,
                  "tn_days": 265,
                  "false_alarms_per_year": 20.4,
                  "precision": 0.1905,
                  "recall_days": 0.1818,
                  "f1_days": 0.186,
                  "false_alarm_ratio": 0.8095,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.1905
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 22,
              "n_episodes": 21,
              "pr_auc": 0.1484,
              "roc_auc": 0.6259,
              "brier": 0.08255,
              "brier_skill_vs_clim": -0.1801,
              "brier_skill_vs_wind": -0.022,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 22,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0709,
                  0.3145
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  -0.0626,
                  0.0693
                ],
                "brier_ci95": [
                  0.0622,
                  0.104
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.005,
                  0.0096
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 2,
                  "fp_days": 4,
                  "fn_days": 20,
                  "tn_days": 278,
                  "false_alarms_per_year": 4.8,
                  "precision": 0.3333,
                  "recall_days": 0.0909,
                  "f1_days": 0.1429,
                  "false_alarm_ratio": 0.6667,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.0952
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 4,
                  "fp_days": 14,
                  "fn_days": 18,
                  "tn_days": 268,
                  "false_alarms_per_year": 16.8,
                  "precision": 0.2222,
                  "recall_days": 0.1818,
                  "f1_days": 0.2,
                  "false_alarm_ratio": 0.7778,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.1905
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 20,
                  "tn_days": 276,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0909,
                  "f1_days": 0.1333,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.0952
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 4,
                  "fp_days": 17,
                  "fn_days": 18,
                  "tn_days": 265,
                  "false_alarms_per_year": 20.4,
                  "precision": 0.1905,
                  "recall_days": 0.1818,
                  "f1_days": 0.186,
                  "false_alarm_ratio": 0.8095,
                  "episodes_total": 21,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.1905
                }
              }
            }
          },
          "core5_elev_10k": {
            "n_positive_days": 44,
            "n_episodes": 34,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 44,
              "n_episodes": 34,
              "pr_auc": 0.2166,
              "roc_auc": 0.625,
              "brier": 0.12642,
              "brier_skill_vs_clim": -0.0552,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 44,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.1322,
                  0.3365
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0994,
                  0.156
                ],
                "delta_brier_vs_wind_ci95": [
                  0.0,
                  0.0
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 1,
                  "fp_days": 6,
                  "fn_days": 43,
                  "tn_days": 254,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.1429,
                  "recall_days": 0.0227,
                  "f1_days": 0.0392,
                  "false_alarm_ratio": 0.8571,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 6,
                  "fp_days": 23,
                  "fn_days": 38,
                  "tn_days": 237,
                  "false_alarms_per_year": 27.6,
                  "precision": 0.2069,
                  "recall_days": 0.1364,
                  "f1_days": 0.1644,
                  "false_alarm_ratio": 0.7931,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.1176
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 1,
                  "fp_days": 7,
                  "fn_days": 43,
                  "tn_days": 253,
                  "false_alarms_per_year": 8.4,
                  "precision": 0.125,
                  "recall_days": 0.0227,
                  "f1_days": 0.0385,
                  "false_alarm_ratio": 0.875,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 0,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 0.0
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 5,
                  "fp_days": 16,
                  "fn_days": 39,
                  "tn_days": 244,
                  "false_alarms_per_year": 19.2,
                  "precision": 0.2381,
                  "recall_days": 0.1136,
                  "f1_days": 0.1538,
                  "false_alarm_ratio": 0.7619,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 3,
                  "episodes_caught_any_day": 4,
                  "episode_onset_recall": 0.0882
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 44,
              "n_episodes": 34,
              "pr_auc": 0.2515,
              "roc_auc": 0.6838,
              "brier": 0.12354,
              "brier_skill_vs_clim": -0.0311,
              "brier_skill_vs_wind": 0.0228,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 44,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.153,
                  0.396
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  -0.0112,
                  0.1005
                ],
                "brier_ci95": [
                  0.0957,
                  0.1537
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0106,
                  0.0052
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 2,
                  "fp_days": 4,
                  "fn_days": 42,
                  "tn_days": 256,
                  "false_alarms_per_year": 4.8,
                  "precision": 0.3333,
                  "recall_days": 0.0455,
                  "f1_days": 0.08,
                  "false_alarm_ratio": 0.6667,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.0294
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 6,
                  "fp_days": 12,
                  "fn_days": 38,
                  "tn_days": 248,
                  "false_alarms_per_year": 14.4,
                  "precision": 0.3333,
                  "recall_days": 0.1364,
                  "f1_days": 0.1935,
                  "false_alarm_ratio": 0.6667,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.1176
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 42,
                  "tn_days": 254,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0455,
                  "f1_days": 0.0769,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.0294
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 6,
                  "fp_days": 15,
                  "fn_days": 38,
                  "tn_days": 245,
                  "false_alarms_per_year": 18.0,
                  "precision": 0.2857,
                  "recall_days": 0.1364,
                  "f1_days": 0.1846,
                  "false_alarm_ratio": 0.7143,
                  "episodes_total": 34,
                  "episodes_caught_at_onset": 4,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.1176
                }
              }
            }
          },
          "ibge26_elev_15k": {
            "n_positive_days": 26,
            "n_episodes": 23,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 26,
              "n_episodes": 23,
              "pr_auc": 0.2084,
              "roc_auc": 0.6385,
              "brier": 0.08479,
              "brier_skill_vs_clim": -0.072,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 26,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0949,
                  0.3875
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0651,
                  0.106
                ],
                "delta_brier_vs_wind_ci95": [
                  0.0,
                  0.0
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 50.98727,
                  "alerts_fired": 7,
                  "alerts_per_year": 8.4,
                  "tp_days": 2,
                  "fp_days": 5,
                  "fn_days": 24,
                  "tn_days": 273,
                  "false_alarms_per_year": 6.0,
                  "precision": 0.2857,
                  "recall_days": 0.0769,
                  "f1_days": 0.1212,
                  "false_alarm_ratio": 0.7143,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.087
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 41.53388,
                  "alerts_fired": 29,
                  "alerts_per_year": 34.8,
                  "tp_days": 7,
                  "fp_days": 22,
                  "fn_days": 19,
                  "tn_days": 256,
                  "false_alarms_per_year": 26.4,
                  "precision": 0.2414,
                  "recall_days": 0.2692,
                  "f1_days": 0.2545,
                  "false_alarm_ratio": 0.7586,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 6,
                  "episodes_caught_any_day": 6,
                  "episode_onset_recall": 0.2609
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 24,
                  "tn_days": 272,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0769,
                  "f1_days": 0.1176,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.087
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 6,
                  "fp_days": 15,
                  "fn_days": 20,
                  "tn_days": 263,
                  "false_alarms_per_year": 18.0,
                  "precision": 0.2857,
                  "recall_days": 0.2308,
                  "f1_days": 0.2553,
                  "false_alarm_ratio": 0.7143,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 5,
                  "episodes_caught_any_day": 5,
                  "episode_onset_recall": 0.2174
                }
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 26,
              "n_episodes": 23,
              "pr_auc": 0.2054,
              "roc_auc": 0.655,
              "brier": 0.08486,
              "brier_skill_vs_clim": -0.0728,
              "brier_skill_vs_wind": -0.0007,
              "bootstrap_95ci": {
                "insufficient_positives": false,
                "n_positives": 26,
                "block_len_days": 7,
                "n_valid_draws": 2000,
                "pr_auc_ci95": [
                  0.0954,
                  0.3983
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  -0.0733,
                  0.0748
                ],
                "brier_ci95": [
                  0.0634,
                  0.1072
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.007,
                  0.0078
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5526,
                  "alerts_fired": 6,
                  "alerts_per_year": 7.2,
                  "tp_days": 2,
                  "fp_days": 4,
                  "fn_days": 24,
                  "tn_days": 274,
                  "false_alarms_per_year": 4.8,
                  "precision": 0.3333,
                  "recall_days": 0.0769,
                  "f1_days": 0.125,
                  "false_alarm_ratio": 0.6667,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.087
                },
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.11872,
                  "alerts_fired": 18,
                  "alerts_per_year": 21.6,
                  "tp_days": 7,
                  "fp_days": 11,
                  "fn_days": 19,
                  "tn_days": 267,
                  "false_alarms_per_year": 13.2,
                  "precision": 0.3889,
                  "recall_days": 0.2692,
                  "f1_days": 0.3182,
                  "false_alarm_ratio": 0.6111,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 6,
                  "episodes_caught_any_day": 6,
                  "episode_onset_recall": 0.2609
                }
              },
              "matched_budget_tiers": {
                "top_10_per_year": {
                  "exact_k_alerts": 8,
                  "alerts_fired": 8,
                  "alerts_per_year": 9.6,
                  "tp_days": 2,
                  "fp_days": 6,
                  "fn_days": 24,
                  "tn_days": 272,
                  "false_alarms_per_year": 7.2,
                  "precision": 0.25,
                  "recall_days": 0.0769,
                  "f1_days": 0.1176,
                  "false_alarm_ratio": 0.75,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 2,
                  "episodes_caught_any_day": 2,
                  "episode_onset_recall": 0.087
                },
                "top_25_per_year": {
                  "exact_k_alerts": 21,
                  "alerts_fired": 21,
                  "alerts_per_year": 25.2,
                  "tp_days": 7,
                  "fp_days": 14,
                  "fn_days": 19,
                  "tn_days": 264,
                  "false_alarms_per_year": 16.8,
                  "precision": 0.3333,
                  "recall_days": 0.2692,
                  "f1_days": 0.2979,
                  "false_alarm_ratio": 0.6667,
                  "episodes_total": 23,
                  "episodes_caught_at_onset": 6,
                  "episodes_caught_any_day": 6,
                  "episode_onset_recall": 0.2609
                }
              }
            }
          }
        }
      }
    },
    "forward_chain_2024_to_2025": {
      "med_24h": {
        "train_window": "2024-01-20..2024-12-31",
        "test_window": "2025-01-01..2025-12-31",
        "t_med_2020_2024_min": 12.3999,
        "n_test_days": 365,
        "n_med_days_2025": 8,
        "n_med_episodes_2025": 4,
        "BASE_CLIM": {
          "n_days": 365,
          "n_positive_days": 8,
          "n_episodes": 4,
          "pr_auc": 0.038,
          "roc_auc": 0.6789,
          "brier": 0.02145,
          "brier_skill_vs_clim": 0.0,
          "brier_skill_vs_wind": -0.3489,
          "bootstrap_95ci": {
            "insufficient_positives": false,
            "n_positives": 8,
            "block_len_days": 7,
            "n_valid_draws": 1985,
            "pr_auc_ci95": [
              0.0089,
              0.1047
            ],
            "delta_pr_auc_vs_wind_ci95": [
              -0.8047,
              0.0059
            ],
            "brier_ci95": [
              0.0028,
              0.0507
            ],
            "delta_brier_vs_wind_ci95": [
              -0.0029,
              0.0184
            ]
          },
          "operating_tiers": {
            "high_alert_10yr": {
              "score_threshold_frozen_from_train": 0.02006,
              "alerts_fired": 30,
              "alerts_per_year": 30.0,
              "tp_days": 0,
              "fp_days": 30,
              "fn_days": 8,
              "tn_days": 327,
              "false_alarms_per_year": 30.0,
              "precision": 0.0,
              "recall_days": 0.0,
              "f1_days": 0.0,
              "false_alarm_ratio": 1.0,
              "episodes_total": 4,
              "episodes_caught_at_onset": 0,
              "episodes_caught_any_day": 0,
              "episode_onset_recall": 0.0
            },
            "watch_alert_25yr": {
              "score_threshold_frozen_from_train": 0.02006,
              "alerts_fired": 30,
              "alerts_per_year": 30.0,
              "tp_days": 0,
              "fp_days": 30,
              "fn_days": 8,
              "tn_days": 327,
              "false_alarms_per_year": 30.0,
              "precision": 0.0,
              "recall_days": 0.0,
              "f1_days": 0.0,
              "false_alarm_ratio": 1.0,
              "episodes_total": 4,
              "episodes_caught_at_onset": 0,
              "episodes_caught_any_day": 0,
              "episode_onset_recall": 0.0
            }
          },
          "matched_budget_tiers": {
            "top_10_per_year": {
              "exact_k_alerts": 10,
              "alerts_fired": 10,
              "alerts_per_year": 10.0,
              "tp_days": 0,
              "fp_days": 10,
              "fn_days": 8,
              "tn_days": 347,
              "false_alarms_per_year": 10.0,
              "precision": 0.0,
              "recall_days": 0.0,
              "f1_days": 0.0,
              "false_alarm_ratio": 1.0,
              "episodes_total": 4,
              "episodes_caught_at_onset": 0,
              "episodes_caught_any_day": 0,
              "episode_onset_recall": 0.0
            },
            "top_25_per_year": {
              "exact_k_alerts": 25,
              "alerts_fired": 25,
              "alerts_per_year": 25.0,
              "tp_days": 0,
              "fp_days": 25,
              "fn_days": 8,
              "tn_days": 332,
              "false_alarms_per_year": 25.0,
              "precision": 0.0,
              "recall_days": 0.0,
              "f1_days": 0.0,
              "false_alarm_ratio": 1.0,
              "episodes_total": 4,
              "episodes_caught_at_onset": 0,
              "episodes_caught_any_day": 0,
              "episode_onset_recall": 0.0
            }
          }
        },
        "BASE_WIND": {
          "n_days": 365,
          "n_positive_days": 8,
          "n_episodes": 4,
          "pr_auc": 0.455,
          "roc_auc": 0.8487,
          "brier": 0.0159,
          "brier_skill_vs_clim": 0.2587,
          "brier_skill_vs_wind": 0.0,
          "bootstrap_95ci": {
            "insufficient_positives": false,
            "n_positives": 8,
            "block_len_days": 7,
            "n_valid_draws": 1985,
            "pr_auc_ci95": [
              0.0223,
              0.8338
            ],
            "delta_pr_auc_vs_wind_ci95": [
              0.0,
              0.0
            ],
            "brier_ci95": [
              0.0048,
              0.0344
            ],
            "delta_brier_vs_wind_ci95": [
              0.0,
              0.0
            ]
          },
          "operating_tiers": {
            "high_alert_10yr": {
              "score_threshold_frozen_from_train": 49.51081,
              "alerts_fired": 15,
              "alerts_per_year": 15.0,
              "tp_days": 4,
              "fp_days": 11,
              "fn_days": 4,
              "tn_days": 346,
              "false_alarms_per_year": 11.0,
              "precision": 0.2667,
              "recall_days": 0.5,
              "f1_days": 0.3478,
              "false_alarm_ratio": 0.7333,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "watch_alert_25yr": {
              "score_threshold_frozen_from_train": 41.0,
              "alerts_fired": 27,
              "alerts_per_year": 27.0,
              "tp_days": 5,
              "fp_days": 22,
              "fn_days": 3,
              "tn_days": 335,
              "false_alarms_per_year": 22.0,
              "precision": 0.1852,
              "recall_days": 0.625,
              "f1_days": 0.2857,
              "false_alarm_ratio": 0.8148,
              "episodes_total": 4,
              "episodes_caught_at_onset": 3,
              "episodes_caught_any_day": 3,
              "episode_onset_recall": 0.75
            }
          },
          "matched_budget_tiers": {
            "top_10_per_year": {
              "exact_k_alerts": 10,
              "alerts_fired": 10,
              "alerts_per_year": 10.0,
              "tp_days": 4,
              "fp_days": 6,
              "fn_days": 4,
              "tn_days": 351,
              "false_alarms_per_year": 6.0,
              "precision": 0.4,
              "recall_days": 0.5,
              "f1_days": 0.4444,
              "false_alarm_ratio": 0.6,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "top_25_per_year": {
              "exact_k_alerts": 25,
              "alerts_fired": 25,
              "alerts_per_year": 25.0,
              "tp_days": 5,
              "fp_days": 20,
              "fn_days": 3,
              "tn_days": 337,
              "false_alarms_per_year": 20.0,
              "precision": 0.2,
              "recall_days": 0.625,
              "f1_days": 0.303,
              "false_alarm_ratio": 0.8,
              "episodes_total": 4,
              "episodes_caught_at_onset": 3,
              "episodes_caught_any_day": 3,
              "episode_onset_recall": 0.75
            }
          }
        },
        "MODEL_SEVERITY": {
          "n_days": 365,
          "n_positive_days": 8,
          "n_episodes": 4,
          "pr_auc": 0.5043,
          "roc_auc": 0.9202,
          "brier": 0.02096,
          "brier_skill_vs_clim": 0.0225,
          "brier_skill_vs_wind": -0.3185,
          "bootstrap_95ci": {
            "insufficient_positives": false,
            "n_positives": 8,
            "block_len_days": 7,
            "n_valid_draws": 1985,
            "pr_auc_ci95": [
              0.0367,
              0.8686
            ],
            "delta_pr_auc_vs_wind_ci95": [
              -0.0297,
              0.1256
            ],
            "brier_ci95": [
              0.0029,
              0.0493
            ],
            "delta_brier_vs_wind_ci95": [
              -0.0028,
              0.017
            ]
          },
          "operating_tiers": {
            "high_alert_10yr": {
              "score_threshold_frozen_from_train": 1.50249,
              "alerts_fired": 4,
              "alerts_per_year": 4.0,
              "tp_days": 3,
              "fp_days": 1,
              "fn_days": 5,
              "tn_days": 356,
              "false_alarms_per_year": 1.0,
              "precision": 0.75,
              "recall_days": 0.375,
              "f1_days": 0.5,
              "false_alarm_ratio": 0.25,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "watch_alert_25yr": {
              "score_threshold_frozen_from_train": 1.03136,
              "alerts_fired": 18,
              "alerts_per_year": 18.0,
              "tp_days": 4,
              "fp_days": 14,
              "fn_days": 4,
              "tn_days": 343,
              "false_alarms_per_year": 14.0,
              "precision": 0.2222,
              "recall_days": 0.5,
              "f1_days": 0.3077,
              "false_alarm_ratio": 0.7778,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            }
          },
          "matched_budget_tiers": {
            "top_10_per_year": {
              "exact_k_alerts": 10,
              "alerts_fired": 10,
              "alerts_per_year": 10.0,
              "tp_days": 4,
              "fp_days": 6,
              "fn_days": 4,
              "tn_days": 351,
              "false_alarms_per_year": 6.0,
              "precision": 0.4,
              "recall_days": 0.5,
              "f1_days": 0.4444,
              "false_alarm_ratio": 0.6,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "top_25_per_year": {
              "exact_k_alerts": 25,
              "alerts_fired": 25,
              "alerts_per_year": 25.0,
              "tp_days": 5,
              "fp_days": 20,
              "fn_days": 3,
              "tn_days": 337,
              "false_alarms_per_year": 20.0,
              "precision": 0.2,
              "recall_days": 0.625,
              "f1_days": 0.303,
              "false_alarm_ratio": 0.8,
              "episodes_total": 4,
              "episodes_caught_at_onset": 3,
              "episodes_caught_any_day": 3,
              "episode_onset_recall": 0.75
            }
          }
        },
        "MODEL_SEVERITY_SOIL": {
          "n_days": 365,
          "n_positive_days": 8,
          "n_episodes": 4,
          "pr_auc": 0.4719,
          "roc_auc": 0.9167,
          "brier": 0.02096,
          "brier_skill_vs_clim": 0.0228,
          "brier_skill_vs_wind": -0.3182,
          "bootstrap_95ci": {
            "insufficient_positives": false,
            "n_positives": 8,
            "block_len_days": 7,
            "n_valid_draws": 1985,
            "pr_auc_ci95": [
              0.0363,
              0.8333
            ],
            "delta_pr_auc_vs_wind_ci95": [
              -0.0791,
              0.0972
            ],
            "brier_ci95": [
              0.0029,
              0.0493
            ],
            "delta_brier_vs_wind_ci95": [
              -0.0028,
              0.017
            ]
          },
          "operating_tiers": {
            "high_alert_10yr": {
              "score_threshold_frozen_from_train": 1.50524,
              "alerts_fired": 4,
              "alerts_per_year": 4.0,
              "tp_days": 3,
              "fp_days": 1,
              "fn_days": 5,
              "tn_days": 356,
              "false_alarms_per_year": 1.0,
              "precision": 0.75,
              "recall_days": 0.375,
              "f1_days": 0.5,
              "false_alarm_ratio": 0.25,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "watch_alert_25yr": {
              "score_threshold_frozen_from_train": 1.03555,
              "alerts_fired": 19,
              "alerts_per_year": 19.0,
              "tp_days": 5,
              "fp_days": 14,
              "fn_days": 3,
              "tn_days": 343,
              "false_alarms_per_year": 14.0,
              "precision": 0.2632,
              "recall_days": 0.625,
              "f1_days": 0.3704,
              "false_alarm_ratio": 0.7368,
              "episodes_total": 4,
              "episodes_caught_at_onset": 3,
              "episodes_caught_any_day": 3,
              "episode_onset_recall": 0.75
            }
          },
          "matched_budget_tiers": {
            "top_10_per_year": {
              "exact_k_alerts": 10,
              "alerts_fired": 10,
              "alerts_per_year": 10.0,
              "tp_days": 4,
              "fp_days": 6,
              "fn_days": 4,
              "tn_days": 351,
              "false_alarms_per_year": 6.0,
              "precision": 0.4,
              "recall_days": 0.5,
              "f1_days": 0.4444,
              "false_alarm_ratio": 0.6,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "top_25_per_year": {
              "exact_k_alerts": 25,
              "alerts_fired": 25,
              "alerts_per_year": 25.0,
              "tp_days": 5,
              "fp_days": 20,
              "fn_days": 3,
              "tn_days": 337,
              "false_alarms_per_year": 20.0,
              "precision": 0.2,
              "recall_days": 0.625,
              "f1_days": 0.303,
              "false_alarm_ratio": 0.8,
              "episodes_total": 4,
              "episodes_caught_at_onset": 3,
              "episodes_caught_any_day": 3,
              "episode_onset_recall": 0.75
            }
          }
        },
        "MODEL_LOGREG": {
          "n_days": 365,
          "n_positive_days": 8,
          "n_episodes": 4,
          "pr_auc": 0.513,
          "roc_auc": 0.8992,
          "brier": 0.01563,
          "brier_skill_vs_clim": 0.2712,
          "brier_skill_vs_wind": 0.0169,
          "bootstrap_95ci": {
            "insufficient_positives": false,
            "n_positives": 8,
            "block_len_days": 7,
            "n_valid_draws": 1985,
            "pr_auc_ci95": [
              0.0421,
              0.8574
            ],
            "delta_pr_auc_vs_wind_ci95": [
              -0.0551,
              0.1592
            ],
            "brier_ci95": [
              0.0036,
              0.0355
            ],
            "delta_brier_vs_wind_ci95": [
              -0.003,
              0.0026
            ]
          },
          "operating_tiers": {
            "high_alert_10yr": {
              "score_threshold_frozen_from_train": 0.0582,
              "alerts_fired": 20,
              "alerts_per_year": 20.0,
              "tp_days": 5,
              "fp_days": 15,
              "fn_days": 3,
              "tn_days": 342,
              "false_alarms_per_year": 15.0,
              "precision": 0.25,
              "recall_days": 0.625,
              "f1_days": 0.3571,
              "false_alarm_ratio": 0.75,
              "episodes_total": 4,
              "episodes_caught_at_onset": 3,
              "episodes_caught_any_day": 3,
              "episode_onset_recall": 0.75
            },
            "watch_alert_25yr": {
              "score_threshold_frozen_from_train": 0.03576,
              "alerts_fired": 30,
              "alerts_per_year": 30.0,
              "tp_days": 6,
              "fp_days": 24,
              "fn_days": 2,
              "tn_days": 333,
              "false_alarms_per_year": 24.0,
              "precision": 0.2,
              "recall_days": 0.75,
              "f1_days": 0.3158,
              "false_alarm_ratio": 0.8,
              "episodes_total": 4,
              "episodes_caught_at_onset": 3,
              "episodes_caught_any_day": 3,
              "episode_onset_recall": 0.75
            }
          },
          "matched_budget_tiers": {
            "top_10_per_year": {
              "exact_k_alerts": 10,
              "alerts_fired": 10,
              "alerts_per_year": 10.0,
              "tp_days": 4,
              "fp_days": 6,
              "fn_days": 4,
              "tn_days": 351,
              "false_alarms_per_year": 6.0,
              "precision": 0.4,
              "recall_days": 0.5,
              "f1_days": 0.4444,
              "false_alarm_ratio": 0.6,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "top_25_per_year": {
              "exact_k_alerts": 25,
              "alerts_fired": 25,
              "alerts_per_year": 25.0,
              "tp_days": 5,
              "fp_days": 20,
              "fn_days": 3,
              "tn_days": 337,
              "false_alarms_per_year": 20.0,
              "precision": 0.2,
              "recall_days": 0.625,
              "f1_days": 0.303,
              "false_alarm_ratio": 0.8,
              "episodes_total": 4,
              "episodes_caught_at_onset": 3,
              "episodes_caught_any_day": 3,
              "episode_onset_recall": 0.75
            }
          }
        },
        "MODEL_HGB": {
          "n_days": 365,
          "n_positive_days": 8,
          "n_episodes": 4,
          "pr_auc": 0.2543,
          "roc_auc": 0.8746,
          "brier": 0.02053,
          "brier_skill_vs_clim": 0.0426,
          "brier_skill_vs_wind": -0.2915,
          "bootstrap_95ci": {
            "insufficient_positives": false,
            "n_positives": 8,
            "block_len_days": 7,
            "n_valid_draws": 1985,
            "pr_auc_ci95": [
              0.0387,
              0.7098
            ],
            "delta_pr_auc_vs_wind_ci95": [
              -0.4302,
              0.0734
            ],
            "brier_ci95": [
              0.0032,
              0.048
            ],
            "delta_brier_vs_wind_ci95": [
              -0.0028,
              0.016
            ]
          },
          "operating_tiers": {
            "high_alert_10yr": {
              "score_threshold_frozen_from_train": 1.24509,
              "alerts_fired": 12,
              "alerts_per_year": 12.0,
              "tp_days": 2,
              "fp_days": 10,
              "fn_days": 6,
              "tn_days": 347,
              "false_alarms_per_year": 10.0,
              "precision": 0.1667,
              "recall_days": 0.25,
              "f1_days": 0.2,
              "false_alarm_ratio": 0.8333,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "watch_alert_25yr": {
              "score_threshold_frozen_from_train": 1.09207,
              "alerts_fired": 21,
              "alerts_per_year": 21.0,
              "tp_days": 2,
              "fp_days": 19,
              "fn_days": 6,
              "tn_days": 338,
              "false_alarms_per_year": 19.0,
              "precision": 0.0952,
              "recall_days": 0.25,
              "f1_days": 0.1379,
              "false_alarm_ratio": 0.9048,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            }
          },
          "matched_budget_tiers": {
            "top_10_per_year": {
              "exact_k_alerts": 10,
              "alerts_fired": 10,
              "alerts_per_year": 10.0,
              "tp_days": 2,
              "fp_days": 8,
              "fn_days": 6,
              "tn_days": 349,
              "false_alarms_per_year": 8.0,
              "precision": 0.2,
              "recall_days": 0.25,
              "f1_days": 0.2222,
              "false_alarm_ratio": 0.8,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "top_25_per_year": {
              "exact_k_alerts": 25,
              "alerts_fired": 25,
              "alerts_per_year": 25.0,
              "tp_days": 3,
              "fp_days": 22,
              "fn_days": 5,
              "tn_days": 335,
              "false_alarms_per_year": 22.0,
              "precision": 0.12,
              "recall_days": 0.375,
              "f1_days": 0.1818,
              "false_alarm_ratio": 0.88,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            }
          }
        }
      },
      "med_48h": {
        "train_window": "2024-01-20..2024-12-31",
        "test_window": "2025-01-01..2025-12-31",
        "t_med_2020_2024_min": 12.3999,
        "n_test_days": 365,
        "n_med_days_2025": 8,
        "n_med_episodes_2025": 4,
        "BASE_CLIM": {
          "n_days": 365,
          "n_positive_days": 8,
          "n_episodes": 4,
          "pr_auc": 0.038,
          "roc_auc": 0.6789,
          "brier": 0.02145,
          "brier_skill_vs_clim": 0.0,
          "brier_skill_vs_wind": -0.2729,
          "bootstrap_95ci": {
            "insufficient_positives": false,
            "n_positives": 8,
            "block_len_days": 7,
            "n_valid_draws": 1985,
            "pr_auc_ci95": [
              0.0089,
              0.1047
            ],
            "delta_pr_auc_vs_wind_ci95": [
              -0.7405,
              -0.0116
            ],
            "brier_ci95": [
              0.0028,
              0.0507
            ],
            "delta_brier_vs_wind_ci95": [
              -0.001,
              0.0133
            ]
          },
          "operating_tiers": {
            "high_alert_10yr": {
              "score_threshold_frozen_from_train": 0.02006,
              "alerts_fired": 30,
              "alerts_per_year": 30.0,
              "tp_days": 0,
              "fp_days": 30,
              "fn_days": 8,
              "tn_days": 327,
              "false_alarms_per_year": 30.0,
              "precision": 0.0,
              "recall_days": 0.0,
              "f1_days": 0.0,
              "false_alarm_ratio": 1.0,
              "episodes_total": 4,
              "episodes_caught_at_onset": 0,
              "episodes_caught_any_day": 0,
              "episode_onset_recall": 0.0
            },
            "watch_alert_25yr": {
              "score_threshold_frozen_from_train": 0.02006,
              "alerts_fired": 30,
              "alerts_per_year": 30.0,
              "tp_days": 0,
              "fp_days": 30,
              "fn_days": 8,
              "tn_days": 327,
              "false_alarms_per_year": 30.0,
              "precision": 0.0,
              "recall_days": 0.0,
              "f1_days": 0.0,
              "false_alarm_ratio": 1.0,
              "episodes_total": 4,
              "episodes_caught_at_onset": 0,
              "episodes_caught_any_day": 0,
              "episode_onset_recall": 0.0
            }
          },
          "matched_budget_tiers": {
            "top_10_per_year": {
              "exact_k_alerts": 10,
              "alerts_fired": 10,
              "alerts_per_year": 10.0,
              "tp_days": 0,
              "fp_days": 10,
              "fn_days": 8,
              "tn_days": 347,
              "false_alarms_per_year": 10.0,
              "precision": 0.0,
              "recall_days": 0.0,
              "f1_days": 0.0,
              "false_alarm_ratio": 1.0,
              "episodes_total": 4,
              "episodes_caught_at_onset": 0,
              "episodes_caught_any_day": 0,
              "episode_onset_recall": 0.0
            },
            "top_25_per_year": {
              "exact_k_alerts": 25,
              "alerts_fired": 25,
              "alerts_per_year": 25.0,
              "tp_days": 0,
              "fp_days": 25,
              "fn_days": 8,
              "tn_days": 332,
              "false_alarms_per_year": 25.0,
              "precision": 0.0,
              "recall_days": 0.0,
              "f1_days": 0.0,
              "false_alarm_ratio": 1.0,
              "episodes_total": 4,
              "episodes_caught_at_onset": 0,
              "episodes_caught_any_day": 0,
              "episode_onset_recall": 0.0
            }
          }
        },
        "BASE_WIND": {
          "n_days": 365,
          "n_positive_days": 8,
          "n_episodes": 4,
          "pr_auc": 0.4369,
          "roc_auc": 0.92,
          "brier": 0.01685,
          "brier_skill_vs_clim": 0.2144,
          "brier_skill_vs_wind": 0.0,
          "bootstrap_95ci": {
            "insufficient_positives": false,
            "n_positives": 8,
            "block_len_days": 7,
            "n_valid_draws": 1985,
            "pr_auc_ci95": [
              0.0395,
              0.7834
            ],
            "delta_pr_auc_vs_wind_ci95": [
              0.0,
              0.0
            ],
            "brier_ci95": [
              0.0039,
              0.038
            ],
            "delta_brier_vs_wind_ci95": [
              0.0,
              0.0
            ]
          },
          "operating_tiers": {
            "high_alert_10yr": {
              "score_threshold_frozen_from_train": 49.17974,
              "alerts_fired": 16,
              "alerts_per_year": 16.0,
              "tp_days": 4,
              "fp_days": 12,
              "fn_days": 4,
              "tn_days": 345,
              "false_alarms_per_year": 12.0,
              "precision": 0.25,
              "recall_days": 0.5,
              "f1_days": 0.3333,
              "false_alarm_ratio": 0.75,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "watch_alert_25yr": {
              "score_threshold_frozen_from_train": 42.59528,
              "alerts_fired": 25,
              "alerts_per_year": 25.0,
              "tp_days": 6,
              "fp_days": 19,
              "fn_days": 2,
              "tn_days": 338,
              "false_alarms_per_year": 19.0,
              "precision": 0.24,
              "recall_days": 0.75,
              "f1_days": 0.3636,
              "false_alarm_ratio": 0.76,
              "episodes_total": 4,
              "episodes_caught_at_onset": 3,
              "episodes_caught_any_day": 3,
              "episode_onset_recall": 0.75
            }
          },
          "matched_budget_tiers": {
            "top_10_per_year": {
              "exact_k_alerts": 10,
              "alerts_fired": 10,
              "alerts_per_year": 10.0,
              "tp_days": 4,
              "fp_days": 6,
              "fn_days": 4,
              "tn_days": 351,
              "false_alarms_per_year": 6.0,
              "precision": 0.4,
              "recall_days": 0.5,
              "f1_days": 0.4444,
              "false_alarm_ratio": 0.6,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "top_25_per_year": {
              "exact_k_alerts": 25,
              "alerts_fired": 25,
              "alerts_per_year": 25.0,
              "tp_days": 6,
              "fp_days": 19,
              "fn_days": 2,
              "tn_days": 338,
              "false_alarms_per_year": 19.0,
              "precision": 0.24,
              "recall_days": 0.75,
              "f1_days": 0.3636,
              "false_alarm_ratio": 0.76,
              "episodes_total": 4,
              "episodes_caught_at_onset": 3,
              "episodes_caught_any_day": 3,
              "episode_onset_recall": 0.75
            }
          }
        },
        "MODEL_SEVERITY": {
          "n_days": 365,
          "n_positive_days": 8,
          "n_episodes": 4,
          "pr_auc": 0.5686,
          "roc_auc": 0.9244,
          "brier": 0.02113,
          "brier_skill_vs_clim": 0.0148,
          "brier_skill_vs_wind": -0.254,
          "bootstrap_95ci": {
            "insufficient_positives": false,
            "n_positives": 8,
            "block_len_days": 7,
            "n_valid_draws": 1985,
            "pr_auc_ci95": [
              0.0405,
              0.8642
            ],
            "delta_pr_auc_vs_wind_ci95": [
              -0.1035,
              0.3966
            ],
            "brier_ci95": [
              0.0029,
              0.0498
            ],
            "delta_brier_vs_wind_ci95": [
              -0.0009,
              0.0123
            ]
          },
          "operating_tiers": {
            "high_alert_10yr": {
              "score_threshold_frozen_from_train": 1.36008,
              "alerts_fired": 10,
              "alerts_per_year": 10.0,
              "tp_days": 4,
              "fp_days": 6,
              "fn_days": 4,
              "tn_days": 351,
              "false_alarms_per_year": 6.0,
              "precision": 0.4,
              "recall_days": 0.5,
              "f1_days": 0.4444,
              "false_alarm_ratio": 0.6,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "watch_alert_25yr": {
              "score_threshold_frozen_from_train": 1.04191,
              "alerts_fired": 20,
              "alerts_per_year": 20.0,
              "tp_days": 6,
              "fp_days": 14,
              "fn_days": 2,
              "tn_days": 343,
              "false_alarms_per_year": 14.0,
              "precision": 0.3,
              "recall_days": 0.75,
              "f1_days": 0.4286,
              "false_alarm_ratio": 0.7,
              "episodes_total": 4,
              "episodes_caught_at_onset": 3,
              "episodes_caught_any_day": 3,
              "episode_onset_recall": 0.75
            }
          },
          "matched_budget_tiers": {
            "top_10_per_year": {
              "exact_k_alerts": 10,
              "alerts_fired": 10,
              "alerts_per_year": 10.0,
              "tp_days": 4,
              "fp_days": 6,
              "fn_days": 4,
              "tn_days": 351,
              "false_alarms_per_year": 6.0,
              "precision": 0.4,
              "recall_days": 0.5,
              "f1_days": 0.4444,
              "false_alarm_ratio": 0.6,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "top_25_per_year": {
              "exact_k_alerts": 25,
              "alerts_fired": 25,
              "alerts_per_year": 25.0,
              "tp_days": 6,
              "fp_days": 19,
              "fn_days": 2,
              "tn_days": 338,
              "false_alarms_per_year": 19.0,
              "precision": 0.24,
              "recall_days": 0.75,
              "f1_days": 0.3636,
              "false_alarm_ratio": 0.76,
              "episodes_total": 4,
              "episodes_caught_at_onset": 3,
              "episodes_caught_any_day": 3,
              "episode_onset_recall": 0.75
            }
          }
        },
        "MODEL_SEVERITY_SOIL": {
          "n_days": 365,
          "n_positive_days": 8,
          "n_episodes": 4,
          "pr_auc": 0.5675,
          "roc_auc": 0.9223,
          "brier": 0.02112,
          "brier_skill_vs_clim": 0.0151,
          "brier_skill_vs_wind": -0.2537,
          "bootstrap_95ci": {
            "insufficient_positives": false,
            "n_positives": 8,
            "block_len_days": 7,
            "n_valid_draws": 1985,
            "pr_auc_ci95": [
              0.0404,
              0.8642
            ],
            "delta_pr_auc_vs_wind_ci95": [
              -0.1048,
              0.3966
            ],
            "brier_ci95": [
              0.0029,
              0.0497
            ],
            "delta_brier_vs_wind_ci95": [
              -0.0009,
              0.0123
            ]
          },
          "operating_tiers": {
            "high_alert_10yr": {
              "score_threshold_frozen_from_train": 1.3592,
              "alerts_fired": 10,
              "alerts_per_year": 10.0,
              "tp_days": 4,
              "fp_days": 6,
              "fn_days": 4,
              "tn_days": 351,
              "false_alarms_per_year": 6.0,
              "precision": 0.4,
              "recall_days": 0.5,
              "f1_days": 0.4444,
              "false_alarm_ratio": 0.6,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "watch_alert_25yr": {
              "score_threshold_frozen_from_train": 1.05867,
              "alerts_fired": 19,
              "alerts_per_year": 19.0,
              "tp_days": 6,
              "fp_days": 13,
              "fn_days": 2,
              "tn_days": 344,
              "false_alarms_per_year": 13.0,
              "precision": 0.3158,
              "recall_days": 0.75,
              "f1_days": 0.4444,
              "false_alarm_ratio": 0.6842,
              "episodes_total": 4,
              "episodes_caught_at_onset": 3,
              "episodes_caught_any_day": 3,
              "episode_onset_recall": 0.75
            }
          },
          "matched_budget_tiers": {
            "top_10_per_year": {
              "exact_k_alerts": 10,
              "alerts_fired": 10,
              "alerts_per_year": 10.0,
              "tp_days": 4,
              "fp_days": 6,
              "fn_days": 4,
              "tn_days": 351,
              "false_alarms_per_year": 6.0,
              "precision": 0.4,
              "recall_days": 0.5,
              "f1_days": 0.4444,
              "false_alarm_ratio": 0.6,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "top_25_per_year": {
              "exact_k_alerts": 25,
              "alerts_fired": 25,
              "alerts_per_year": 25.0,
              "tp_days": 6,
              "fp_days": 19,
              "fn_days": 2,
              "tn_days": 338,
              "false_alarms_per_year": 19.0,
              "precision": 0.24,
              "recall_days": 0.75,
              "f1_days": 0.3636,
              "false_alarm_ratio": 0.76,
              "episodes_total": 4,
              "episodes_caught_at_onset": 3,
              "episodes_caught_any_day": 3,
              "episode_onset_recall": 0.75
            }
          }
        },
        "MODEL_LOGREG": {
          "n_days": 365,
          "n_positive_days": 8,
          "n_episodes": 4,
          "pr_auc": 0.5389,
          "roc_auc": 0.9041,
          "brier": 0.01646,
          "brier_skill_vs_clim": 0.2325,
          "brier_skill_vs_wind": 0.0231,
          "bootstrap_95ci": {
            "insufficient_positives": false,
            "n_positives": 8,
            "block_len_days": 7,
            "n_valid_draws": 1985,
            "pr_auc_ci95": [
              0.0356,
              0.8633
            ],
            "delta_pr_auc_vs_wind_ci95": [
              -0.0738,
              0.3333
            ],
            "brier_ci95": [
              0.0034,
              0.0377
            ],
            "delta_brier_vs_wind_ci95": [
              -0.0023,
              0.0016
            ]
          },
          "operating_tiers": {
            "high_alert_10yr": {
              "score_threshold_frozen_from_train": 0.08799,
              "alerts_fired": 12,
              "alerts_per_year": 12.0,
              "tp_days": 5,
              "fp_days": 7,
              "fn_days": 3,
              "tn_days": 350,
              "false_alarms_per_year": 7.0,
              "precision": 0.4167,
              "recall_days": 0.625,
              "f1_days": 0.5,
              "false_alarm_ratio": 0.5833,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "watch_alert_25yr": {
              "score_threshold_frozen_from_train": 0.03437,
              "alerts_fired": 36,
              "alerts_per_year": 36.0,
              "tp_days": 6,
              "fp_days": 30,
              "fn_days": 2,
              "tn_days": 327,
              "false_alarms_per_year": 30.0,
              "precision": 0.1667,
              "recall_days": 0.75,
              "f1_days": 0.2727,
              "false_alarm_ratio": 0.8333,
              "episodes_total": 4,
              "episodes_caught_at_onset": 3,
              "episodes_caught_any_day": 3,
              "episode_onset_recall": 0.75
            }
          },
          "matched_budget_tiers": {
            "top_10_per_year": {
              "exact_k_alerts": 10,
              "alerts_fired": 10,
              "alerts_per_year": 10.0,
              "tp_days": 4,
              "fp_days": 6,
              "fn_days": 4,
              "tn_days": 351,
              "false_alarms_per_year": 6.0,
              "precision": 0.4,
              "recall_days": 0.5,
              "f1_days": 0.4444,
              "false_alarm_ratio": 0.6,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "top_25_per_year": {
              "exact_k_alerts": 25,
              "alerts_fired": 25,
              "alerts_per_year": 25.0,
              "tp_days": 6,
              "fp_days": 19,
              "fn_days": 2,
              "tn_days": 338,
              "false_alarms_per_year": 19.0,
              "precision": 0.24,
              "recall_days": 0.75,
              "f1_days": 0.3636,
              "false_alarm_ratio": 0.76,
              "episodes_total": 4,
              "episodes_caught_at_onset": 3,
              "episodes_caught_any_day": 3,
              "episode_onset_recall": 0.75
            }
          }
        },
        "MODEL_HGB": {
          "n_days": 365,
          "n_positive_days": 8,
          "n_episodes": 4,
          "pr_auc": 0.2896,
          "roc_auc": 0.8967,
          "brier": 0.02028,
          "brier_skill_vs_clim": 0.0546,
          "brier_skill_vs_wind": -0.2034,
          "bootstrap_95ci": {
            "insufficient_positives": false,
            "n_positives": 8,
            "block_len_days": 7,
            "n_valid_draws": 1985,
            "pr_auc_ci95": [
              0.0313,
              0.699
            ],
            "delta_pr_auc_vs_wind_ci95": [
              -0.4226,
              0.2819
            ],
            "brier_ci95": [
              0.0032,
              0.0473
            ],
            "delta_brier_vs_wind_ci95": [
              -0.0009,
              0.0102
            ]
          },
          "operating_tiers": {
            "high_alert_10yr": {
              "score_threshold_frozen_from_train": 1.19057,
              "alerts_fired": 16,
              "alerts_per_year": 16.0,
              "tp_days": 3,
              "fp_days": 13,
              "fn_days": 5,
              "tn_days": 344,
              "false_alarms_per_year": 13.0,
              "precision": 0.1875,
              "recall_days": 0.375,
              "f1_days": 0.25,
              "false_alarm_ratio": 0.8125,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "watch_alert_25yr": {
              "score_threshold_frozen_from_train": 0.95436,
              "alerts_fired": 31,
              "alerts_per_year": 31.0,
              "tp_days": 3,
              "fp_days": 28,
              "fn_days": 5,
              "tn_days": 329,
              "false_alarms_per_year": 28.0,
              "precision": 0.0968,
              "recall_days": 0.375,
              "f1_days": 0.1538,
              "false_alarm_ratio": 0.9032,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            }
          },
          "matched_budget_tiers": {
            "top_10_per_year": {
              "exact_k_alerts": 10,
              "alerts_fired": 10,
              "alerts_per_year": 10.0,
              "tp_days": 3,
              "fp_days": 7,
              "fn_days": 5,
              "tn_days": 350,
              "false_alarms_per_year": 7.0,
              "precision": 0.3,
              "recall_days": 0.375,
              "f1_days": 0.3333,
              "false_alarm_ratio": 0.7,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            },
            "top_25_per_year": {
              "exact_k_alerts": 25,
              "alerts_fired": 25,
              "alerts_per_year": 25.0,
              "tp_days": 3,
              "fp_days": 22,
              "fn_days": 5,
              "tn_days": 335,
              "false_alarms_per_year": 22.0,
              "precision": 0.12,
              "recall_days": 0.375,
              "f1_days": 0.1818,
              "false_alarm_ratio": 0.88,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            }
          }
        }
      }
    },
    "ise_2026_audit": {
      "total_ise_events_2026_jan_oct": 7,
      "ise_events_hitting_core5_15k": 5,
      "sev_24h_high_caught_of_all_ise": 2,
      "wind_24h_high_caught_of_all_ise": 1,
      "sev_24h_high_caught_of_elev_ise": 2,
      "wind_24h_high_caught_of_elev_ise": 1,
      "sev_24h_watch_caught_of_elev_ise": 3,
      "wind_24h_watch_caught_of_elev_ise": 3,
      "events": [
        {
          "event_code": "ISE 01 - 01/2026 - SP",
          "start_date": "2026-01-07",
          "end_date": "2026-01-09",
          "in_aneel_emerg_csv": true,
          "santo_andre_ibge_ise_chi": 35851.1,
          "peak_core5_date": "2026-01-08",
          "peak_core5_chi": 25109.3,
          "peak_ibge26_chi": 26384.9,
          "hit_elevated_core5_15k": true,
          "hit_elevated_ibge26_15k": true,
          "sev_24h_high_any_window_day": false,
          "sev_24h_high_on_elev_day": false,
          "sev_24h_watch_on_elev_day": false,
          "sev_48h_high_on_elev_day": false,
          "wind_24h_high_any_window_day": false,
          "wind_24h_high_on_elev_day": false,
          "wind_24h_watch_on_elev_day": false
        },
        {
          "event_code": "ISE 02 - 01/2026 - SP",
          "start_date": "2026-01-12",
          "end_date": "2026-01-21",
          "in_aneel_emerg_csv": true,
          "santo_andre_ibge_ise_chi": 197993.0,
          "peak_core5_date": "2026-01-19",
          "peak_core5_chi": 81973.3,
          "peak_ibge26_chi": 133282.4,
          "hit_elevated_core5_15k": true,
          "hit_elevated_ibge26_15k": true,
          "sev_24h_high_any_window_day": false,
          "sev_24h_high_on_elev_day": false,
          "sev_24h_watch_on_elev_day": true,
          "sev_48h_high_on_elev_day": true,
          "wind_24h_high_any_window_day": false,
          "wind_24h_high_on_elev_day": false,
          "wind_24h_watch_on_elev_day": true
        },
        {
          "event_code": "ISE 03 - 02/2026 - SP",
          "start_date": "2026-02-01",
          "end_date": "2026-02-04",
          "in_aneel_emerg_csv": true,
          "santo_andre_ibge_ise_chi": 9854.7,
          "peak_core5_date": "2026-02-01",
          "peak_core5_chi": 4330.7,
          "peak_ibge26_chi": 6644.3,
          "hit_elevated_core5_15k": false,
          "hit_elevated_ibge26_15k": false,
          "sev_24h_high_any_window_day": false,
          "sev_24h_high_on_elev_day": false,
          "sev_24h_watch_on_elev_day": false,
          "sev_48h_high_on_elev_day": false,
          "wind_24h_high_any_window_day": false,
          "wind_24h_high_on_elev_day": false,
          "wind_24h_watch_on_elev_day": false
        },
        {
          "event_code": "ISE 04 - 03/2026 - SP",
          "start_date": "2026-03-06",
          "end_date": "2026-03-09",
          "in_aneel_emerg_csv": true,
          "santo_andre_ibge_ise_chi": 24759.5,
          "peak_core5_date": "2026-03-08",
          "peak_core5_chi": 12990.0,
          "peak_ibge26_chi": 14740.0,
          "hit_elevated_core5_15k": false,
          "hit_elevated_ibge26_15k": false,
          "sev_24h_high_any_window_day": false,
          "sev_24h_high_on_elev_day": false,
          "sev_24h_watch_on_elev_day": false,
          "sev_48h_high_on_elev_day": false,
          "wind_24h_high_any_window_day": false,
          "wind_24h_high_on_elev_day": false,
          "wind_24h_watch_on_elev_day": false
        },
        {
          "event_code": "ISE 05 - 08/2026 - SP",
          "start_date": "2026-08-30",
          "end_date": "2026-09-08",
          "in_aneel_emerg_csv": true,
          "santo_andre_ibge_ise_chi": 52386.4,
          "peak_core5_date": "2026-09-01",
          "peak_core5_chi": 29820.4,
          "peak_ibge26_chi": 27342.6,
          "hit_elevated_core5_15k": true,
          "hit_elevated_ibge26_15k": true,
          "sev_24h_high_any_window_day": true,
          "sev_24h_high_on_elev_day": true,
          "sev_24h_watch_on_elev_day": true,
          "sev_48h_high_on_elev_day": true,
          "wind_24h_high_any_window_day": true,
          "wind_24h_high_on_elev_day": true,
          "wind_24h_watch_on_elev_day": true
        },
        {
          "event_code": "ISE 06 - 09/2026 - SP",
          "start_date": "2026-09-10",
          "end_date": "2026-09-15",
          "in_aneel_emerg_csv": true,
          "santo_andre_ibge_ise_chi": 67437.0,
          "peak_core5_date": "2026-09-11",
          "peak_core5_chi": 21186.8,
          "peak_ibge26_chi": 43183.5,
          "hit_elevated_core5_15k": true,
          "hit_elevated_ibge26_15k": true,
          "sev_24h_high_any_window_day": true,
          "sev_24h_high_on_elev_day": true,
          "sev_24h_watch_on_elev_day": true,
          "sev_48h_high_on_elev_day": true,
          "wind_24h_high_any_window_day": false,
          "wind_24h_high_on_elev_day": false,
          "wind_24h_watch_on_elev_day": true
        },
        {
          "event_code": "ISE 07 - 10/2026 - SP",
          "start_date": "2026-10-09",
          "end_date": "2026-10-18",
          "in_aneel_emerg_csv": false,
          "santo_andre_ibge_ise_chi": 44594.4,
          "peak_core5_date": "2026-10-09",
          "peak_core5_chi": 19520.0,
          "peak_ibge26_chi": 20627.1,
          "hit_elevated_core5_15k": true,
          "hit_elevated_ibge26_15k": true,
          "sev_24h_high_any_window_day": false,
          "sev_24h_high_on_elev_day": false,
          "sev_24h_watch_on_elev_day": false,
          "sev_48h_high_on_elev_day": false,
          "wind_24h_high_any_window_day": false,
          "wind_24h_high_on_elev_day": false,
          "wind_24h_watch_on_elev_day": false
        }
      ]
    },
    "major_events_2026_postmortem": [
      {
        "date": "2026-01-19",
        "is_med_core5": true,
        "is_med_ibge26_exact": true,
        "core5_saidi_min": 15.34,
        "core5_chi": 81973.0,
        "core5_customer_interruptions": 26150,
        "ibge26_saidi_min": 21.63,
        "ibge26_customer_interruptions": 35568,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 90.7,
        "gfs_24h_gust_kmh": 44.6,
        "icon_24h_gust_kmh": 50.0,
        "gfs_24h_cape": 660.0,
        "api_14d_clag1_mm": 76.2,
        "p_sev_24h": 0.105,
        "p_sev_48h": 0.1188,
        "caught_24h_high": false,
        "caught_24h_watch": true,
        "caught_48h_high": true,
        "caught_48h_watch": true,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": true,
        "wind_baseline_48h_high": false
      }
    ],
    "elevated_events_2026_postmortem": [
      {
        "date": "2026-01-19",
        "is_med_core5": true,
        "core5_saidi_min": 15.34,
        "core5_chi": 81973.0,
        "core5_customer_interruptions": 26150,
        "ibge26_chi": 133282.0,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 90.7,
        "gfs_24h_gust_kmh": 44.6,
        "icon_24h_gust_kmh": 50.0,
        "gfs_24h_cape": 660.0,
        "api_14d_clag1_mm": 76.2,
        "caught_24h_high": false,
        "caught_24h_watch": true,
        "caught_48h_high": true,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": true
      },
      {
        "date": "2026-03-17",
        "is_med_core5": false,
        "core5_saidi_min": 10.96,
        "core5_chi": 58581.0,
        "core5_customer_interruptions": 237854,
        "ibge26_chi": 57091.0,
        "dominant_cause": "upstream_transmission",
        "weather_chi_share_pct": 0.3,
        "gfs_24h_gust_kmh": 17.6,
        "icon_24h_gust_kmh": 35.6,
        "gfs_24h_cape": 360.0,
        "api_14d_clag1_mm": 61.8,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-01-20",
        "is_med_core5": false,
        "core5_saidi_min": 8.82,
        "core5_chi": 47124.0,
        "core5_customer_interruptions": 9963,
        "ibge26_chi": 34482.0,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 93.0,
        "gfs_24h_gust_kmh": 36.4,
        "icon_24h_gust_kmh": 43.2,
        "gfs_24h_cape": 60.0,
        "api_14d_clag1_mm": 77.6,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-10-24",
        "is_med_core5": false,
        "core5_saidi_min": 5.6,
        "core5_chi": 29934.0,
        "core5_customer_interruptions": 21059,
        "ibge26_chi": 31967.0,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 79.8,
        "gfs_24h_gust_kmh": 25.9,
        "icon_24h_gust_kmh": 41.8,
        "gfs_24h_cape": 1000.0,
        "api_14d_clag1_mm": 32.1,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-09-01",
        "is_med_core5": false,
        "core5_saidi_min": 5.58,
        "core5_chi": 29820.0,
        "core5_customer_interruptions": 18711,
        "ibge26_chi": 27343.0,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 98.7,
        "gfs_24h_gust_kmh": 83.5,
        "icon_24h_gust_kmh": 69.1,
        "gfs_24h_cape": 620.0,
        "api_14d_clag1_mm": 4.0,
        "caught_24h_high": true,
        "caught_24h_watch": true,
        "caught_48h_high": true,
        "wind_baseline_24h_high": true,
        "wind_baseline_24h_watch": true
      },
      {
        "date": "2026-03-27",
        "is_med_core5": false,
        "core5_saidi_min": 5.08,
        "core5_chi": 27127.0,
        "core5_customer_interruptions": 13525,
        "ibge26_chi": 10416.0,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 95.8,
        "gfs_24h_gust_kmh": 18.7,
        "icon_24h_gust_kmh": 34.9,
        "gfs_24h_cape": 550.0,
        "api_14d_clag1_mm": 20.8,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-09-19",
        "is_med_core5": false,
        "core5_saidi_min": 4.73,
        "core5_chi": 25278.0,
        "core5_customer_interruptions": 4750,
        "ibge26_chi": 18047.0,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 68.2,
        "gfs_24h_gust_kmh": 34.2,
        "icon_24h_gust_kmh": 27.0,
        "gfs_24h_cape": 110.0,
        "api_14d_clag1_mm": 76.1,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-01-08",
        "is_med_core5": false,
        "core5_saidi_min": 4.7,
        "core5_chi": 25109.0,
        "core5_customer_interruptions": 6380,
        "ibge26_chi": 26385.0,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 97.6,
        "gfs_24h_gust_kmh": 36.4,
        "icon_24h_gust_kmh": 31.0,
        "gfs_24h_cape": 1240.0,
        "api_14d_clag1_mm": 47.2,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-01-27",
        "is_med_core5": false,
        "core5_saidi_min": 4.7,
        "core5_chi": 25098.0,
        "core5_customer_interruptions": 17784,
        "ibge26_chi": 27111.0,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 96.9,
        "gfs_24h_gust_kmh": 14.4,
        "icon_24h_gust_kmh": 35.6,
        "gfs_24h_cape": 1780.0,
        "api_14d_clag1_mm": 59.2,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-09-26",
        "is_med_core5": false,
        "core5_saidi_min": 4.49,
        "core5_chi": 24013.0,
        "core5_customer_interruptions": 14912,
        "ibge26_chi": 9679.0,
        "dominant_cause": "third_party_other",
        "weather_chi_share_pct": 27.6,
        "gfs_24h_gust_kmh": 15.8,
        "icon_24h_gust_kmh": 25.2,
        "gfs_24h_cape": 1260.0,
        "api_14d_clag1_mm": 48.5,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-09-11",
        "is_med_core5": false,
        "core5_saidi_min": 3.97,
        "core5_chi": 21187.0,
        "core5_customer_interruptions": 50504,
        "ibge26_chi": 43183.0,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 88.7,
        "gfs_24h_gust_kmh": 50.0,
        "icon_24h_gust_kmh": 60.8,
        "gfs_24h_cape": 1620.0,
        "api_14d_clag1_mm": 66.9,
        "caught_24h_high": true,
        "caught_24h_watch": true,
        "caught_48h_high": true,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": true
      },
      {
        "date": "2026-07-29",
        "is_med_core5": false,
        "core5_saidi_min": 3.83,
        "core5_chi": 20487.0,
        "core5_customer_interruptions": 11840,
        "ibge26_chi": 17065.0,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 77.7,
        "gfs_24h_gust_kmh": 43.9,
        "icon_24h_gust_kmh": 43.6,
        "gfs_24h_cape": 40.0,
        "api_14d_clag1_mm": 10.2,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": true
      },
      {
        "date": "2026-01-02",
        "is_med_core5": false,
        "core5_saidi_min": 3.79,
        "core5_chi": 20277.0,
        "core5_customer_interruptions": 38643,
        "ibge26_chi": 21016.0,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 99.1,
        "gfs_24h_gust_kmh": 36.7,
        "icon_24h_gust_kmh": 54.4,
        "gfs_24h_cape": 1460.0,
        "api_14d_clag1_mm": 53.5,
        "caught_24h_high": false,
        "caught_24h_watch": true,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-10-09",
        "is_med_core5": false,
        "core5_saidi_min": 3.65,
        "core5_chi": 19520.0,
        "core5_customer_interruptions": 9006,
        "ibge26_chi": 20627.0,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 50.2,
        "gfs_24h_gust_kmh": 19.4,
        "icon_24h_gust_kmh": 29.2,
        "gfs_24h_cape": 1470.0,
        "api_14d_clag1_mm": 37.8,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-08-15",
        "is_med_core5": false,
        "core5_saidi_min": 3.6,
        "core5_chi": 19259.0,
        "core5_customer_interruptions": 22492,
        "ibge26_chi": 18318.0,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 90.0,
        "gfs_24h_gust_kmh": 16.6,
        "icon_24h_gust_kmh": 28.4,
        "gfs_24h_cape": 400.0,
        "api_14d_clag1_mm": 10.1,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-05-10",
        "is_med_core5": false,
        "core5_saidi_min": 3.36,
        "core5_chi": 17966.0,
        "core5_customer_interruptions": 10485,
        "ibge26_chi": 14395.0,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 93.6,
        "gfs_24h_gust_kmh": 26.3,
        "icon_24h_gust_kmh": 30.6,
        "gfs_24h_cape": 40.0,
        "api_14d_clag1_mm": 11.6,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-04-27",
        "is_med_core5": false,
        "core5_saidi_min": 3.22,
        "core5_chi": 17218.0,
        "core5_customer_interruptions": 5320,
        "ibge26_chi": 17351.0,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 90.8,
        "gfs_24h_gust_kmh": 25.6,
        "icon_24h_gust_kmh": 46.1,
        "gfs_24h_cape": 200.0,
        "api_14d_clag1_mm": 2.1,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-01-24",
        "is_med_core5": false,
        "core5_saidi_min": 3.13,
        "core5_chi": 16707.0,
        "core5_customer_interruptions": 4627,
        "ibge26_chi": 17184.0,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 88.5,
        "gfs_24h_gust_kmh": 19.8,
        "icon_24h_gust_kmh": 34.9,
        "gfs_24h_cape": 660.0,
        "api_14d_clag1_mm": 71.5,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-02-22",
        "is_med_core5": false,
        "core5_saidi_min": 3.08,
        "core5_chi": 16435.0,
        "core5_customer_interruptions": 19951,
        "ibge26_chi": 17691.0,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 94.9,
        "gfs_24h_gust_kmh": 31.7,
        "icon_24h_gust_kmh": 42.1,
        "gfs_24h_cape": 490.0,
        "api_14d_clag1_mm": 35.4,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-03-04",
        "is_med_core5": false,
        "core5_saidi_min": 3.06,
        "core5_chi": 16355.0,
        "core5_customer_interruptions": 8114,
        "ibge26_chi": 16985.0,
        "dominant_cause": "equipment_failure",
        "weather_chi_share_pct": 28.0,
        "gfs_24h_gust_kmh": 14.4,
        "icon_24h_gust_kmh": 33.8,
        "gfs_24h_cape": 10.0,
        "api_14d_clag1_mm": 73.9,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-10-14",
        "is_med_core5": false,
        "core5_saidi_min": 3.04,
        "core5_chi": 16247.0,
        "core5_customer_interruptions": 22271,
        "ibge26_chi": 16954.0,
        "dominant_cause": "overload",
        "weather_chi_share_pct": 5.1,
        "gfs_24h_gust_kmh": 26.6,
        "icon_24h_gust_kmh": 37.8,
        "gfs_24h_cape": 1180.0,
        "api_14d_clag1_mm": 49.8,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-07-27",
        "is_med_core5": false,
        "core5_saidi_min": 3.03,
        "core5_chi": 16190.0,
        "core5_customer_interruptions": 61354,
        "ibge26_chi": 16077.0,
        "dominant_cause": "upstream_transmission",
        "weather_chi_share_pct": 0.1,
        "gfs_24h_gust_kmh": 14.0,
        "icon_24h_gust_kmh": 17.6,
        "gfs_24h_cape": 0.0,
        "api_14d_clag1_mm": 14.8,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "caught_48h_high": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      }
    ],
    "live_browser_models": {
      "day1_24h": {
        "lead_days": 1,
        "target": "IEEE_1366_MED",
        "ridge_alpha": 300.0,
        "features": [
          "gfs_day1_gust_max",
          "icon_day1_gust_max",
          "ens_day1_gust_max",
          "ens_day1_gust_spread",
          "gfs_day1_gust_h45",
          "gfs_day1_precip_sum",
          "icon_day1_precip_sum",
          "ens_day1_precip_1h_max",
          "gfs_day1_cape_max",
          "gfs_day1_temp_max",
          "era5_rain_3d_clag1",
          "era5_rain_7d_clag1",
          "era5_rain_14d_clag1",
          "era5_api_14d_clag1",
          "gust_x_api_day1",
          "sin_doy",
          "cos_doy"
        ],
        "train_medians": [
          21.2,
          33.65,
          33.8,
          10.8,
          0.0,
          0.1,
          0.0,
          0.1,
          130.0,
          26.4,
          8.2,
          27.5,
          63.8,
          25.127353,
          105.482346,
          -0.03977,
          -0.039769
        ],
        "scaler_mean": [
          24.44986,
          33.89986,
          34.607725,
          10.86573,
          0.390449,
          2.678371,
          2.64059,
          1.249157,
          446.867978,
          25.925562,
          16.068399,
          37.504073,
          75.526545,
          32.144756,
          106.146993,
          -0.004534,
          -0.025473
        ],
        "scaler_scale": [
          10.349046,
          8.797606,
          9.057503,
          6.032196,
          2.12973,
          6.31964,
          5.969557,
          2.82184,
          572.763501,
          4.798592,
          20.453952,
          37.929417,
          61.966185,
          28.636231,
          48.723944,
          0.715519,
          0.698114
        ],
        "ridge_coef": [
          0.05421,
          0.051879,
          0.041024,
          -0.04547,
          0.104563,
          0.024956,
          0.071486,
          0.024995,
          0.057247,
          -0.010524,
          0.007852,
          0.014049,
          -0.025454,
          -0.007932,
          0.031216,
          -0.002855,
          0.019836
        ],
        "ridge_intercept": 0.649526,
        "platt_scaler_mean": 0.655073,
        "platt_scaler_scale": 0.295959,
        "platt_coef": 0.879553,
        "platt_intercept": -4.615637,
        "cutoffs": {
          "high_alert_10yr": 1.552601,
          "watch_alert_25yr": 1.118724
        },
        "wind_baseline_cutoffs_kmh": {
          "high_alert_10yr": 50.99,
          "watch_alert_25yr": 41.53
        },
        "feature_importance_abs_std": [
          {
            "feature": "gfs_day1_gust_h45",
            "std_coef": 0.1046
          },
          {
            "feature": "icon_day1_precip_sum",
            "std_coef": 0.0715
          },
          {
            "feature": "gfs_day1_cape_max",
            "std_coef": 0.0572
          },
          {
            "feature": "gfs_day1_gust_max",
            "std_coef": 0.0542
          },
          {
            "feature": "icon_day1_gust_max",
            "std_coef": 0.0519
          },
          {
            "feature": "ens_day1_gust_spread",
            "std_coef": -0.0455
          },
          {
            "feature": "ens_day1_gust_max",
            "std_coef": 0.041
          },
          {
            "feature": "gust_x_api_day1",
            "std_coef": 0.0312
          },
          {
            "feature": "era5_rain_14d_clag1",
            "std_coef": -0.0255
          },
          {
            "feature": "gfs_day1_precip_sum",
            "std_coef": 0.025
          },
          {
            "feature": "ens_day1_precip_1h_max",
            "std_coef": 0.025
          },
          {
            "feature": "cos_doy",
            "std_coef": 0.0198
          },
          {
            "feature": "era5_rain_7d_clag1",
            "std_coef": 0.014
          },
          {
            "feature": "gfs_day1_temp_max",
            "std_coef": -0.0105
          },
          {
            "feature": "era5_rain_3d_clag1",
            "std_coef": 0.0079
          },
          {
            "feature": "era5_api_14d_clag1",
            "std_coef": -0.0079
          },
          {
            "feature": "sin_doy",
            "std_coef": -0.0029
          }
        ]
      },
      "day2_48h": {
        "lead_days": 2,
        "target": "IEEE_1366_MED",
        "ridge_alpha": 300.0,
        "features": [
          "gfs_day2_gust_max",
          "icon_day2_gust_max",
          "ens_day2_gust_max",
          "ens_day2_gust_spread",
          "gfs_day2_gust_h45",
          "gfs_day2_precip_sum",
          "icon_day2_precip_sum",
          "ens_day2_precip_1h_max",
          "gfs_day2_cape_max",
          "gfs_day2_temp_max",
          "era5_rain_3d_clag2",
          "era5_rain_7d_clag2",
          "era5_rain_14d_clag2",
          "era5_api_14d_clag2",
          "gust_x_api_day2",
          "sin_doy",
          "cos_doy"
        ],
        "train_medians": [
          21.6,
          32.8,
          33.3,
          10.1,
          0.0,
          0.1,
          0.0,
          0.1,
          150.0,
          26.5,
          8.15,
          27.5,
          63.8,
          25.127353,
          104.713769,
          -0.03977,
          -0.039769
        ],
        "scaler_mean": [
          24.968258,
          33.623596,
          34.410253,
          10.228652,
          0.380618,
          2.495787,
          2.424157,
          1.111096,
          459.676966,
          25.96882,
          16.024719,
          37.53441,
          75.545084,
          32.140009,
          104.964063,
          -0.004534,
          -0.025473
        ],
        "scaler_scale": [
          10.4467,
          8.607531,
          8.851751,
          5.815085,
          2.107322,
          5.677603,
          5.289876,
          2.171367,
          597.191256,
          4.84941,
          20.443051,
          37.940918,
          61.972726,
          28.634481,
          47.027341,
          0.715519,
          0.698114
        ],
        "ridge_coef": [
          0.046414,
          0.070652,
          0.040559,
          -0.064484,
          0.085383,
          0.04268,
          0.053163,
          0.059874,
          0.048763,
          -0.003252,
          -0.007862,
          0.013529,
          -0.025846,
          -0.005419,
          0.029227,
          0.000501,
          0.018134
        ],
        "ridge_intercept": 0.649526,
        "platt_scaler_mean": 0.653499,
        "platt_scaler_scale": 0.301565,
        "platt_coef": 0.856968,
        "platt_intercept": -4.555915,
        "cutoffs": {
          "high_alert_10yr": 1.501595,
          "watch_alert_25yr": 1.120349
        },
        "wind_baseline_cutoffs_kmh": {
          "high_alert_10yr": 52.6,
          "watch_alert_25yr": 42.6
        },
        "feature_importance_abs_std": [
          {
            "feature": "gfs_day2_gust_h45",
            "std_coef": 0.0854
          },
          {
            "feature": "icon_day2_gust_max",
            "std_coef": 0.0707
          },
          {
            "feature": "ens_day2_gust_spread",
            "std_coef": -0.0645
          },
          {
            "feature": "ens_day2_precip_1h_max",
            "std_coef": 0.0599
          },
          {
            "feature": "icon_day2_precip_sum",
            "std_coef": 0.0532
          },
          {
            "feature": "gfs_day2_cape_max",
            "std_coef": 0.0488
          },
          {
            "feature": "gfs_day2_gust_max",
            "std_coef": 0.0464
          },
          {
            "feature": "gfs_day2_precip_sum",
            "std_coef": 0.0427
          },
          {
            "feature": "ens_day2_gust_max",
            "std_coef": 0.0406
          },
          {
            "feature": "gust_x_api_day2",
            "std_coef": 0.0292
          },
          {
            "feature": "era5_rain_14d_clag2",
            "std_coef": -0.0258
          },
          {
            "feature": "cos_doy",
            "std_coef": 0.0181
          },
          {
            "feature": "era5_rain_7d_clag2",
            "std_coef": 0.0135
          },
          {
            "feature": "era5_rain_3d_clag2",
            "std_coef": -0.0079
          },
          {
            "feature": "era5_api_14d_clag2",
            "std_coef": -0.0054
          },
          {
            "feature": "gfs_day2_temp_max",
            "std_coef": -0.0033
          },
          {
            "feature": "sin_doy",
            "std_coef": 0.0005
          }
        ]
      }
    }
  },
  "clusters": [
    {
      "cluster_id": 12968,
      "cluster_name": "RIO GRANDE",
      "is_core5": false,
      "is_exclusive_sa": false,
      "sa_2026_row_share_pct": 29.5,
      "sa_2026_chi_share_pct": 33.3,
      "neighborhoods_pt": "Paranapiacaba, Parque Andreense, Rio Grande",
      "neighborhoods_en": "Paranapiacaba, Parque Andreense, Rio Grande",
      "active_customers_2026": 35343,
      "full_years_observed_2018_2025": 8,
      "total_unplanned_events_2018_2026": 20384,
      "annual_chi_hours_2018_2025": 763970.0,
      "mean_annual_saidi_hours_2018_2025": 19.64,
      "recent_2024_2025_saidi_hours_per_cust": 32.59,
      "observed_2026_jan_oct_saidi_hours": 12.1,
      "caidi_customer_weighted_hours_2024_2026": 2.41,
      "caidi_customer_weighted_hours_2018_2026": 1.99,
      "median_ticket_restore_hours": 4.23,
      "p90_ticket_restore_hours": 22.34,
      "weather_tree_chi_share_pct": 70.9,
      "equipment_chi_share_pct": 19.0,
      "vulnerability_rank": 1
    },
    {
      "cluster_id": 12987,
      "cluster_name": "UTINGA",
      "is_core5": true,
      "is_exclusive_sa": false,
      "sa_2026_row_share_pct": 80.5,
      "sa_2026_chi_share_pct": 78.9,
      "neighborhoods_pt": "Utinga, Santa Teresinha, Camilópolis, Bangú",
      "neighborhoods_en": "Utinga, Santa Teresinha, Camilópolis, Bangú",
      "active_customers_2026": 70170,
      "full_years_observed_2018_2025": 8,
      "total_unplanned_events_2018_2026": 20519,
      "annual_chi_hours_2018_2025": 834252.9,
      "mean_annual_saidi_hours_2018_2025": 12.47,
      "recent_2024_2025_saidi_hours_per_cust": 19.96,
      "observed_2026_jan_oct_saidi_hours": 6.08,
      "caidi_customer_weighted_hours_2024_2026": 2.66,
      "caidi_customer_weighted_hours_2018_2026": 2.66,
      "median_ticket_restore_hours": 4.17,
      "p90_ticket_restore_hours": 21.81,
      "weather_tree_chi_share_pct": 74.7,
      "equipment_chi_share_pct": 16.3,
      "vulnerability_rank": 2
    },
    {
      "cluster_id": 13000,
      "cluster_name": "VITÓRIA",
      "is_core5": true,
      "is_exclusive_sa": false,
      "sa_2026_row_share_pct": 77.4,
      "sa_2026_chi_share_pct": 81.7,
      "neighborhoods_pt": "Vila Vitória, Vila Pires, Jardim Santo André",
      "neighborhoods_en": "Vila Vitória, Vila Pires, Jardim Santo André",
      "active_customers_2026": 104564,
      "full_years_observed_2018_2025": 8,
      "total_unplanned_events_2018_2026": 40672,
      "annual_chi_hours_2018_2025": 988895.9,
      "mean_annual_saidi_hours_2018_2025": 9.63,
      "recent_2024_2025_saidi_hours_per_cust": 18.29,
      "observed_2026_jan_oct_saidi_hours": 4.81,
      "caidi_customer_weighted_hours_2024_2026": 2.88,
      "caidi_customer_weighted_hours_2018_2026": 2.21,
      "median_ticket_restore_hours": 4.35,
      "p90_ticket_restore_hours": 22.06,
      "weather_tree_chi_share_pct": 61.1,
      "equipment_chi_share_pct": 22.1,
      "vulnerability_rank": 3
    },
    {
      "cluster_id": 12976,
      "cluster_name": "SILVESTRE",
      "is_core5": false,
      "is_exclusive_sa": false,
      "sa_2026_row_share_pct": 36.9,
      "sa_2026_chi_share_pct": 36.1,
      "neighborhoods_pt": "Jardim Silvestre, Vila Linda, Vila Luzita",
      "neighborhoods_en": "Jardim Silvestre, Vila Linda, Vila Luzita",
      "active_customers_2026": 52628,
      "full_years_observed_2018_2025": 8,
      "total_unplanned_events_2018_2026": 13654,
      "annual_chi_hours_2018_2025": 559936.3,
      "mean_annual_saidi_hours_2018_2025": 11.12,
      "recent_2024_2025_saidi_hours_per_cust": 17.64,
      "observed_2026_jan_oct_saidi_hours": 2.63,
      "caidi_customer_weighted_hours_2024_2026": 3.62,
      "caidi_customer_weighted_hours_2018_2026": 2.77,
      "median_ticket_restore_hours": 3.76,
      "p90_ticket_restore_hours": 21.51,
      "weather_tree_chi_share_pct": 76.2,
      "equipment_chi_share_pct": 16.1,
      "vulnerability_rank": 4
    },
    {
      "cluster_id": 12936,
      "cluster_name": "MENINOS",
      "is_core5": false,
      "is_exclusive_sa": false,
      "sa_2026_row_share_pct": 48.2,
      "sa_2026_chi_share_pct": 64.3,
      "neighborhoods_pt": "Vila Sacadura Cabral e divisa Rudge Ramos",
      "neighborhoods_en": "Vila Sacadura Cabral & border",
      "active_customers_2026": 20631,
      "full_years_observed_2018_2025": 8,
      "total_unplanned_events_2018_2026": 7458,
      "annual_chi_hours_2018_2025": 191871.8,
      "mean_annual_saidi_hours_2018_2025": 10.65,
      "recent_2024_2025_saidi_hours_per_cust": 15.77,
      "observed_2026_jan_oct_saidi_hours": 1.88,
      "caidi_customer_weighted_hours_2024_2026": 4.57,
      "caidi_customer_weighted_hours_2018_2026": 3.41,
      "median_ticket_restore_hours": 4.12,
      "p90_ticket_restore_hours": 22.27,
      "weather_tree_chi_share_pct": 71.2,
      "equipment_chi_share_pct": 16.6,
      "vulnerability_rank": 5
    },
    {
      "cluster_id": 12973,
      "cluster_name": "SANTO ANDRÉ",
      "is_core5": true,
      "is_exclusive_sa": true,
      "sa_2026_row_share_pct": 100.0,
      "sa_2026_chi_share_pct": 100.0,
      "neighborhoods_pt": "Centro, Casa Branca, Paraíso, Vila Assunção",
      "neighborhoods_en": "Centro, Casa Branca, Paraíso, Vila Assunção",
      "active_customers_2026": 54016,
      "full_years_observed_2018_2025": 8,
      "total_unplanned_events_2018_2026": 15541,
      "annual_chi_hours_2018_2025": 481665.4,
      "mean_annual_saidi_hours_2018_2025": 9.46,
      "recent_2024_2025_saidi_hours_per_cust": 15.64,
      "observed_2026_jan_oct_saidi_hours": 4.46,
      "caidi_customer_weighted_hours_2024_2026": 2.23,
      "caidi_customer_weighted_hours_2018_2026": 2.4,
      "median_ticket_restore_hours": 3.75,
      "p90_ticket_restore_hours": 20.33,
      "weather_tree_chi_share_pct": 74.8,
      "equipment_chi_share_pct": 16.8,
      "vulnerability_rank": 6
    },
    {
      "cluster_id": 12947,
      "cluster_name": "NAÇÕES",
      "is_core5": false,
      "is_exclusive_sa": false,
      "sa_2026_row_share_pct": 29.9,
      "sa_2026_chi_share_pct": 21.3,
      "neighborhoods_pt": "Parque das Nações, Oratório, Pq. Novo Oratório",
      "neighborhoods_en": "Parque das Nações, Oratório, Pq. Novo Oratório",
      "active_customers_2026": 114598,
      "full_years_observed_2018_2025": 8,
      "total_unplanned_events_2018_2026": 42804,
      "annual_chi_hours_2018_2025": 1185867.0,
      "mean_annual_saidi_hours_2018_2025": 10.58,
      "recent_2024_2025_saidi_hours_per_cust": 14.86,
      "observed_2026_jan_oct_saidi_hours": 7.62,
      "caidi_customer_weighted_hours_2024_2026": 2.24,
      "caidi_customer_weighted_hours_2018_2026": 2.48,
      "median_ticket_restore_hours": 4.34,
      "p90_ticket_restore_hours": 21.03,
      "weather_tree_chi_share_pct": 63.4,
      "equipment_chi_share_pct": 23.2,
      "vulnerability_rank": 7
    },
    {
      "cluster_id": 12874,
      "cluster_name": "CAPUAVA",
      "is_core5": true,
      "is_exclusive_sa": false,
      "sa_2026_row_share_pct": 82.7,
      "sa_2026_chi_share_pct": 90.2,
      "neighborhoods_pt": "Capuava, Parque Capuava, Cidade São Jorge",
      "neighborhoods_en": "Capuava, Parque Capuava, Cidade São Jorge",
      "active_customers_2026": 46202,
      "full_years_observed_2018_2025": 8,
      "total_unplanned_events_2018_2026": 16660,
      "annual_chi_hours_2018_2025": 371383.1,
      "mean_annual_saidi_hours_2018_2025": 8.07,
      "recent_2024_2025_saidi_hours_per_cust": 13.33,
      "observed_2026_jan_oct_saidi_hours": 4.87,
      "caidi_customer_weighted_hours_2024_2026": 2.96,
      "caidi_customer_weighted_hours_2018_2026": 2.62,
      "median_ticket_restore_hours": 4.16,
      "p90_ticket_restore_hours": 21.26,
      "weather_tree_chi_share_pct": 63.0,
      "equipment_chi_share_pct": 22.2,
      "vulnerability_rank": 8
    },
    {
      "cluster_id": 12866,
      "cluster_name": "CAMPESTRE",
      "is_core5": true,
      "is_exclusive_sa": false,
      "sa_2026_row_share_pct": 75.7,
      "sa_2026_chi_share_pct": 78.9,
      "neighborhoods_pt": "Campestre, Bairro Jardim, Figueiras",
      "neighborhoods_en": "Campestre, Bairro Jardim, Figueiras",
      "active_customers_2026": 45634,
      "full_years_observed_2018_2025": 8,
      "total_unplanned_events_2018_2026": 12621,
      "annual_chi_hours_2018_2025": 355001.1,
      "mean_annual_saidi_hours_2018_2025": 8.06,
      "recent_2024_2025_saidi_hours_per_cust": 12.2,
      "observed_2026_jan_oct_saidi_hours": 4.58,
      "caidi_customer_weighted_hours_2024_2026": 3.89,
      "caidi_customer_weighted_hours_2018_2026": 2.96,
      "median_ticket_restore_hours": 3.93,
      "p90_ticket_restore_hours": 20.85,
      "weather_tree_chi_share_pct": 75.2,
      "equipment_chi_share_pct": 16.9,
      "vulnerability_rank": 9
    },
    {
      "cluster_id": 16606,
      "cluster_name": "SERTÃOZINHO",
      "is_core5": false,
      "is_exclusive_sa": false,
      "sa_2026_row_share_pct": 36.2,
      "sa_2026_chi_share_pct": 31.8,
      "neighborhoods_pt": "Sertãozinho e divisa com Mauá",
      "neighborhoods_en": "Sertãozinho & Mauá border",
      "active_customers_2026": 18963,
      "full_years_observed_2018_2025": 6,
      "total_unplanned_events_2018_2026": 6732,
      "annual_chi_hours_2018_2025": 146596.3,
      "mean_annual_saidi_hours_2018_2025": 7.8,
      "recent_2024_2025_saidi_hours_per_cust": 9.95,
      "observed_2026_jan_oct_saidi_hours": 5.19,
      "caidi_customer_weighted_hours_2024_2026": 2.08,
      "caidi_customer_weighted_hours_2018_2026": 2.25,
      "median_ticket_restore_hours": 4.4,
      "p90_ticket_restore_hours": 22.39,
      "weather_tree_chi_share_pct": 48.8,
      "equipment_chi_share_pct": 30.8,
      "vulnerability_rank": 10
    }
  ],
  "enel_live_snapshot": {
    "status": "ok",
    "source_url": "https://www.enel.com.br/content/enel-br/pt-saopaulo/megamenu/Informativos/mapa-falta-de-luz.html",
    "updated_brt": "27/12/2026 18:44:21",
    "ibge_muni": 3547809,
    "municipality": "Santo André",
    "active_customers": 369650,
    "customers_without_power": 117,
    "pct_without_power": "0,03"
  },
  "forecast_snapshot": {
    "issued_brt": "27/12/2026 21:11",
    "antecedent_through": "2026-12-26",
    "antecedent_source": "gfs_seamless_past_18d_completed_days",
    "d1": {
      "date": "2026-12-28",
      "ensGust": 37.1,
      "rainSum": 1.4,
      "rain7": 31.5,
      "api14": 31.4,
      "raw": 0.6377,
      "prob": 0.0093,
      "tier": "low"
    },
    "d2": {
      "date": "2026-12-29",
      "ensGust": 34.9,
      "rainSum": 7.6,
      "rain7": 31.5,
      "api14": 31.4,
      "raw": 1.0401,
      "prob": 0.0305,
      "tier": "low"
    }
  },
  "enel_sp_2026_emergencies": [
    {
      "event_code": "ISE 01 - 01/2026 - SP",
      "in_aneel_emerg_csv": true,
      "in_2026_parquet": true,
      "start_date": "2026-01-07",
      "end_date": "2026-01-09",
      "santo_andre_ibge_chi": 35851.1,
      "santo_andre_ibge_rows": 77,
      "core5_ise_chi": 36923.7,
      "chi_limit_enel_sp": 682535.68,
      "chi_total_enel_sp": 769050.61,
      "contingency_activated": "Sim"
    },
    {
      "event_code": "ISE 02 - 01/2026 - SP",
      "in_aneel_emerg_csv": true,
      "in_2026_parquet": true,
      "start_date": "2026-01-12",
      "end_date": "2026-01-21",
      "santo_andre_ibge_chi": 197993.0,
      "santo_andre_ibge_rows": 296,
      "core5_ise_chi": 148244.1,
      "chi_limit_enel_sp": 682535.68,
      "chi_total_enel_sp": 2989344.86,
      "contingency_activated": "Sim"
    },
    {
      "event_code": "ISE 03 - 02/2026 - SP",
      "in_aneel_emerg_csv": true,
      "in_2026_parquet": true,
      "start_date": "2026-02-01",
      "end_date": "2026-02-04",
      "santo_andre_ibge_chi": 9854.7,
      "santo_andre_ibge_rows": 48,
      "core5_ise_chi": 5143.4,
      "chi_limit_enel_sp": 682535.68,
      "chi_total_enel_sp": 1055165.29,
      "contingency_activated": "Sim"
    },
    {
      "event_code": "ISE 04 - 03/2026 - SP",
      "in_aneel_emerg_csv": true,
      "in_2026_parquet": true,
      "start_date": "2026-03-06",
      "end_date": "2026-03-09",
      "santo_andre_ibge_chi": 24759.5,
      "santo_andre_ibge_rows": 69,
      "core5_ise_chi": 20661.0,
      "chi_limit_enel_sp": 682535.68,
      "chi_total_enel_sp": 1143365.97,
      "contingency_activated": "Sim"
    },
    {
      "event_code": "ISE 05 - 08/2026 - SP",
      "in_aneel_emerg_csv": true,
      "in_2026_parquet": true,
      "start_date": "2026-08-30",
      "end_date": "2026-09-08",
      "santo_andre_ibge_chi": 52386.4,
      "santo_andre_ibge_rows": 135,
      "core5_ise_chi": 49883.0,
      "chi_limit_enel_sp": 682535.68,
      "chi_total_enel_sp": 2103403.71,
      "contingency_activated": "Sim"
    },
    {
      "event_code": "ISE 06 - 09/2026 - SP",
      "in_aneel_emerg_csv": true,
      "in_2026_parquet": true,
      "start_date": "2026-09-10",
      "end_date": "2026-09-15",
      "santo_andre_ibge_chi": 67437.0,
      "santo_andre_ibge_rows": 145,
      "core5_ise_chi": 43636.3,
      "chi_limit_enel_sp": 682535.68,
      "chi_total_enel_sp": 1485736.46,
      "contingency_activated": "Não"
    },
    {
      "event_code": "ISE 07 - 10/2026 - SP",
      "in_aneel_emerg_csv": false,
      "in_2026_parquet": true,
      "start_date": "2026-10-09",
      "end_date": "2026-10-18",
      "santo_andre_ibge_chi": 44594.4,
      "santo_andre_ibge_rows": 95,
      "core5_ise_chi": 36834.8,
      "chi_limit_enel_sp": null,
      "chi_total_enel_sp": null,
      "contingency_activated": null
    }
  ],
  "outage_manifest": {
    "calendar_start": "2018-01-01",
    "calendar_end": "2026-10-31",
    "total_calendar_days": 3226,
    "year_audits": [
      {
        "year": 2018,
        "schema": "aneel_v1_2018_2025",
        "raw_unplanned_rows": 17094,
        "dedup_rows": 17094,
        "dedup_ratio": 1.0,
        "negative_duration_rows_clamped": 0,
        "expurgo_extreme_rows_retained": 1147,
        "min_date": "2018-01-01",
        "max_date": "2018-12-31"
      },
      {
        "year": 2019,
        "schema": "aneel_v1_2018_2025",
        "raw_unplanned_rows": 15651,
        "dedup_rows": 15651,
        "dedup_ratio": 1.0,
        "negative_duration_rows_clamped": 0,
        "expurgo_extreme_rows_retained": 842,
        "min_date": "2019-01-01",
        "max_date": "2019-12-31"
      },
      {
        "year": 2020,
        "schema": "aneel_v1_2018_2025",
        "raw_unplanned_rows": 14926,
        "dedup_rows": 14925,
        "dedup_ratio": 1.0,
        "negative_duration_rows_clamped": 0,
        "expurgo_extreme_rows_retained": 586,
        "min_date": "2020-01-01",
        "max_date": "2020-12-31"
      },
      {
        "year": 2021,
        "schema": "aneel_v1_2018_2025",
        "raw_unplanned_rows": 16206,
        "dedup_rows": 16206,
        "dedup_ratio": 1.0,
        "negative_duration_rows_clamped": 0,
        "expurgo_extreme_rows_retained": 929,
        "min_date": "2021-01-01",
        "max_date": "2021-12-31"
      },
      {
        "year": 2022,
        "schema": "aneel_v1_2018_2025",
        "raw_unplanned_rows": 20196,
        "dedup_rows": 20196,
        "dedup_ratio": 1.0,
        "negative_duration_rows_clamped": 0,
        "expurgo_extreme_rows_retained": 2047,
        "min_date": "2022-01-01",
        "max_date": "2022-12-31"
      },
      {
        "year": 2023,
        "schema": "aneel_v1_2018_2025",
        "raw_unplanned_rows": 23149,
        "dedup_rows": 23149,
        "dedup_ratio": 1.0,
        "negative_duration_rows_clamped": 0,
        "expurgo_extreme_rows_retained": 2715,
        "min_date": "2023-01-01",
        "max_date": "2023-12-31"
      },
      {
        "year": 2024,
        "schema": "aneel_v1_2018_2025",
        "raw_unplanned_rows": 28816,
        "dedup_rows": 28816,
        "dedup_ratio": 1.0,
        "negative_duration_rows_clamped": 0,
        "expurgo_extreme_rows_retained": 3714,
        "min_date": "2024-01-01",
        "max_date": "2024-12-31"
      },
      {
        "year": 2025,
        "schema": "aneel_v1_2018_2025",
        "raw_unplanned_rows": 66492,
        "dedup_rows": 33246,
        "dedup_ratio": 2.0,
        "negative_duration_rows_clamped": 0,
        "expurgo_extreme_rows_retained": 4287,
        "min_date": "2025-01-01",
        "max_date": "2025-12-31"
      },
      {
        "year": 2026,
        "schema": "aneel_v2_2026",
        "raw_unplanned_rows": 28520,
        "dedup_rows": 28520,
        "dedup_ratio": 1.0,
        "negative_duration_rows_clamped": 0,
        "expurgo_extreme_rows_retained": 2002,
        "min_date": "2026-01-01",
        "max_date": "2026-10-31"
      }
    ]
  },
  "weather_manifest": {
    "previous_runs": {
      "start": "2024-01-20",
      "end": "2026-12-26",
      "days": 1072,
      "gfs_day1_non_null_days": 1072,
      "icon_day1_non_null_days": 1072,
      "gfs_day2_non_null_days": 1072,
      "icon_day2_non_null_days": 1072,
      "mean_abs_diff_gfs_day1_vs_day0_kmh": 3.69
    },
    "era5_archive": {
      "model": "era5",
      "start": "2017-01-01",
      "end": "2026-12-21",
      "days": 3642,
      "causal_lag_rule": "strictly completed days <= D - L - 1 (shift=2 for 24h lead, shift=3 for 48h lead)",
      "api_decay": 0.85,
      "annual_mean_soil_0_7": {
        "2017": 0.4319,
        "2018": 0.4541,
        "2019": 0.4491,
        "2020": 0.4321,
        "2021": 0.4547,
        "2022": 0.4522,
        "2023": 0.4407,
        "2024": 0.4268,
        "2025": 0.4376,
        "2026": 0.4534
      }
    }
  }
};
