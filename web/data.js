window.ENERGY_BUNDLE = {
  "summary": {
    "generated_at_utc": "2026-12-27T21:28:06.935061+00:00",
    "project": "santo-andre-energy",
    "version": "0.1.0",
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
          "alpha_ln_saidi": -0.378766,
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
          "logreg_C": 0.05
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
            "brier_skill_vs_wind": -0.0359,
            "bootstrap_95ci": {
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
            }
          },
          "BASE_WIND": {
            "label": "Simple Wind-Only Rule (GFS 24h Gust)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.1795,
            "roc_auc": 0.826,
            "brier": 0.01696,
            "brier_skill_vs_clim": 0.0347,
            "brier_skill_vs_wind": 0.0,
            "bootstrap_95ci": {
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
                0.0291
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
            }
          },
          "MODEL_SEVERITY": {
            "label": "Physics Severity Ridge (GFS+ICON+CAPE+Soil, 24h)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.2434,
            "roc_auc": 0.8752,
            "brier": 0.01637,
            "brier_skill_vs_clim": 0.0682,
            "brier_skill_vs_wind": 0.0347,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.0408,
                0.5115
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0759,
                0.1954
              ],
              "brier_ci95": [
                0.0062,
                0.0289
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0023,
                0.0009
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.5164,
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
                "score_threshold_frozen_from_train": 1.07916,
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
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.5714
              }
            }
          },
          "MODEL_LOGREG": {
            "label": "L2 Logistic Regression (GFS+ICON+CAPE+Soil, 24h)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.2818,
            "roc_auc": 0.837,
            "brier": 0.01591,
            "brier_skill_vs_clim": 0.0945,
            "brier_skill_vs_wind": 0.062,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.044,
                0.5405
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.061,
                0.2695
              ],
              "brier_ci95": [
                0.006,
                0.0283
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0028,
                0.0003
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.09247,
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
                "score_threshold_frozen_from_train": 0.03739,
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
            "label": "Shallow Gradient Boosting (GFS+ICON+CAPE+Soil, 24h)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.1386,
            "roc_auc": 0.827,
            "brier": 0.01696,
            "brier_skill_vs_clim": 0.0348,
            "brier_skill_vs_wind": 0.0001,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.0383,
                0.3658
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.292,
                0.1918
              ],
              "brier_ci95": [
                0.006,
                0.0305
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0028,
                0.0035
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.4139,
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
                "score_threshold_frozen_from_train": 1.12318,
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
            "brier_skill_vs_wind": 0.4397,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 1265,
              "pr_auc_ci95": [
                0.0065,
                0.0316
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.1783,
                -0.0235
              ],
              "brier_ci95": [
                0.0033,
                0.0129
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0075,
                0.0001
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
            }
          },
          "BASE_WIND": {
            "label": "Simple Wind-Only Rule (GFS 24h Gust)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.05,
            "roc_auc": 0.9373,
            "brier": 0.00595,
            "brier_skill_vs_clim": -0.7847,
            "brier_skill_vs_wind": 0.0,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 1265,
              "pr_auc_ci95": [
                0.0323,
                0.2
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0,
                0.0
              ],
              "brier_ci95": [
                0.0036,
                0.0147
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
            }
          },
          "MODEL_SEVERITY": {
            "label": "Physics Severity Ridge (GFS+ICON+CAPE+Soil, 24h)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.125,
            "roc_auc": 0.9769,
            "brier": 0.00409,
            "brier_skill_vs_clim": -0.2266,
            "brier_skill_vs_wind": 0.3127,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 1265,
              "pr_auc_ci95": [
                0.0769,
                0.5
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0269,
                0.3019
              ],
              "brier_ci95": [
                0.0033,
                0.0115
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0061,
                -0.0001
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.5164,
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
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.07916,
                "alerts_fired": 22,
                "alerts_per_year": 26.4,
                "tp_days": 1,
                "fp_days": 21,
                "fn_days": 0,
                "tn_days": 282,
                "false_alarms_per_year": 25.2,
                "precision": 0.0455,
                "recall_days": 1.0,
                "f1_days": 0.087,
                "false_alarm_ratio": 0.9545,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            }
          },
          "MODEL_LOGREG": {
            "label": "L2 Logistic Regression (GFS+ICON+CAPE+Soil, 24h)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.1111,
            "roc_auc": 0.9736,
            "brier": 0.00512,
            "brier_skill_vs_clim": -0.5355,
            "brier_skill_vs_wind": 0.1396,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 1265,
              "pr_auc_ci95": [
                0.0714,
                0.4167
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0178,
                0.263
              ],
              "brier_ci95": [
                0.0032,
                0.0129
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0022,
                -0.0003
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.09247,
                "alerts_fired": 10,
                "alerts_per_year": 12.0,
                "tp_days": 1,
                "fp_days": 9,
                "fn_days": 0,
                "tn_days": 294,
                "false_alarms_per_year": 10.8,
                "precision": 0.1,
                "recall_days": 1.0,
                "f1_days": 0.1818,
                "false_alarm_ratio": 0.9,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.03739,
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
            }
          },
          "MODEL_HGB": {
            "label": "Shallow Gradient Boosting (GFS+ICON+CAPE+Soil, 24h)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.0714,
            "roc_auc": 0.9571,
            "brier": 0.00463,
            "brier_skill_vs_clim": -0.3896,
            "brier_skill_vs_wind": 0.2213,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 1265,
              "pr_auc_ci95": [
                0.0476,
                0.3031
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0051,
                0.1415
              ],
              "brier_ci95": [
                0.0038,
                0.0126
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0062,
                0.0009
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.4139,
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
                "score_threshold_frozen_from_train": 1.12318,
                "alerts_fired": 20,
                "alerts_per_year": 24.0,
                "tp_days": 1,
                "fp_days": 19,
                "fn_days": 0,
                "tn_days": 284,
                "false_alarms_per_year": 22.8,
                "precision": 0.05,
                "recall_days": 1.0,
                "f1_days": 0.0952,
                "false_alarm_ratio": 0.95,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            }
          }
        },
        "test_2026_geo_sensitivity": {
          "core5_primary": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.05,
              "roc_auc": 0.9373,
              "brier": 0.00595,
              "brier_skill_vs_clim": -0.7847,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0323,
                  0.2
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0036,
                  0.0147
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
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.125,
              "roc_auc": 0.9769,
              "brier": 0.00409,
              "brier_skill_vs_clim": -0.2266,
              "brier_skill_vs_wind": 0.3127,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0769,
                  0.5
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0269,
                  0.3019
                ],
                "brier_ci95": [
                  0.0033,
                  0.0115
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0061,
                  -0.0001
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5164,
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
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.07916,
                  "alerts_fired": 22,
                  "alerts_per_year": 26.4,
                  "tp_days": 1,
                  "fp_days": 21,
                  "fn_days": 0,
                  "tn_days": 282,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0455,
                  "recall_days": 1.0,
                  "f1_days": 0.087,
                  "false_alarm_ratio": 0.9545,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "excl1_100pct_sa": {
            "n_positive_days": 0,
            "n_episodes": 0,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 0,
              "n_episodes": 0,
              "pr_auc": 0.0,
              "roc_auc": 0.5,
              "brier": 0.00303,
              "brier_skill_vs_clim": -24.6799,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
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
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 0,
              "n_episodes": 0,
              "pr_auc": 0.0,
              "roc_auc": 0.5,
              "brier": 0.00144,
              "brier_skill_vs_clim": -11.1891,
              "brier_skill_vs_wind": 0.5253,
              "bootstrap_95ci": {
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
                  "score_threshold_frozen_from_train": 1.5164,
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
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.07916,
                  "alerts_fired": 22,
                  "alerts_per_year": 26.4,
                  "tp_days": 0,
                  "fp_days": 22,
                  "fn_days": 0,
                  "tn_days": 282,
                  "false_alarms_per_year": 26.4,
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
          "all10_abc": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.05,
              "roc_auc": 0.9373,
              "brier": 0.00595,
              "brier_skill_vs_clim": -0.7847,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0323,
                  0.2
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0036,
                  0.0147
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
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.125,
              "roc_auc": 0.9769,
              "brier": 0.00409,
              "brier_skill_vs_clim": -0.2266,
              "brier_skill_vs_wind": 0.3127,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0769,
                  0.5
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0269,
                  0.3019
                ],
                "brier_ci95": [
                  0.0033,
                  0.0115
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0061,
                  -0.0001
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5164,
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
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.07916,
                  "alerts_fired": 22,
                  "alerts_per_year": 26.4,
                  "tp_days": 1,
                  "fp_days": 21,
                  "fn_days": 0,
                  "tn_days": 282,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0455,
                  "recall_days": 1.0,
                  "f1_days": 0.087,
                  "false_alarm_ratio": 0.9545,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "ibge26_exact_muni": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.05,
              "roc_auc": 0.9373,
              "brier": 0.00595,
              "brier_skill_vs_clim": -0.7847,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0323,
                  0.2
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0036,
                  0.0147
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
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.125,
              "roc_auc": 0.9769,
              "brier": 0.00409,
              "brier_skill_vs_clim": -0.2266,
              "brier_skill_vs_wind": 0.3127,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0769,
                  0.5
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0269,
                  0.3019
                ],
                "brier_ci95": [
                  0.0033,
                  0.0115
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0061,
                  -0.0001
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5164,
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
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.07916,
                  "alerts_fired": 22,
                  "alerts_per_year": 26.4,
                  "tp_days": 1,
                  "fp_days": 21,
                  "fn_days": 0,
                  "tn_days": 282,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0455,
                  "recall_days": 1.0,
                  "f1_days": 0.087,
                  "false_alarm_ratio": 0.9545,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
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
          "logreg_C": 0.1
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
            "brier_skill_vs_wind": -0.0389,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.0212,
                0.1955
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.3267,
                0.019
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
            }
          },
          "BASE_WIND": {
            "label": "Simple Wind-Only Rule (GFS 48h Gust)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.1761,
            "roc_auc": 0.8693,
            "brier": 0.01691,
            "brier_skill_vs_clim": 0.0374,
            "brier_skill_vs_wind": 0.0,
            "bootstrap_95ci": {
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
            }
          },
          "MODEL_SEVERITY": {
            "label": "Physics Severity Ridge (GFS+ICON+CAPE+Soil, 48h)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.1612,
            "roc_auc": 0.8749,
            "brier": 0.01705,
            "brier_skill_vs_clim": 0.0296,
            "brier_skill_vs_wind": -0.0081,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.0411,
                0.413
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.1132,
                0.1006
              ],
              "brier_ci95": [
                0.0062,
                0.0304
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0013,
                0.002
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.48041,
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
                "score_threshold_frozen_from_train": 1.11579,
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
            "label": "L2 Logistic Regression (GFS+ICON+CAPE+Soil, 48h)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.2057,
            "roc_auc": 0.8432,
            "brier": 0.01662,
            "brier_skill_vs_clim": 0.0542,
            "brier_skill_vs_wind": 0.0174,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.0345,
                0.4609
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.1244,
                0.2122
              ],
              "brier_ci95": [
                0.0063,
                0.0294
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0022,
                0.0013
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.11908,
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
                "score_threshold_frozen_from_train": 0.04458,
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
            "label": "Shallow Gradient Boosting (GFS+ICON+CAPE+Soil, 48h)",
            "n_days": 712,
            "n_positive_days": 13,
            "n_episodes": 7,
            "pr_auc": 0.1178,
            "roc_auc": 0.8367,
            "brier": 0.01736,
            "brier_skill_vs_clim": 0.0122,
            "brier_skill_vs_wind": -0.0262,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 1998,
              "pr_auc_ci95": [
                0.0377,
                0.2784
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.2549,
                0.0844
              ],
              "brier_ci95": [
                0.0062,
                0.0311
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0017,
                0.0033
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.39526,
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
                "score_threshold_frozen_from_train": 1.07862,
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
            "brier_skill_vs_wind": 0.3951,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 1265,
              "pr_auc_ci95": [
                0.0065,
                0.0316
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.1158,
                -0.0164
              ],
              "brier_ci95": [
                0.0033,
                0.0129
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0048,
                -0.0002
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
            "brier_skill_vs_clim": -0.6532,
            "brier_skill_vs_wind": 0.0,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 1265,
              "pr_auc_ci95": [
                0.0254,
                0.1429
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0,
                0.0
              ],
              "brier_ci95": [
                0.0038,
                0.0137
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
            }
          },
          "MODEL_SEVERITY": {
            "label": "Physics Severity Ridge (GFS+ICON+CAPE+Soil, 48h)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.1,
            "roc_auc": 0.9703,
            "brier": 0.00421,
            "brier_skill_vs_clim": -0.2618,
            "brier_skill_vs_wind": 0.2367,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 1265,
              "pr_auc_ci95": [
                0.0625,
                0.375
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0282,
                0.252
              ],
              "brier_ci95": [
                0.0035,
                0.0118
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0041,
                0.0004
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.48041,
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
                "score_threshold_frozen_from_train": 1.11579,
                "alerts_fired": 33,
                "alerts_per_year": 39.6,
                "tp_days": 1,
                "fp_days": 32,
                "fn_days": 0,
                "tn_days": 271,
                "false_alarms_per_year": 38.4,
                "precision": 0.0303,
                "recall_days": 1.0,
                "f1_days": 0.0588,
                "false_alarm_ratio": 0.9697,
                "episodes_total": 1,
                "episodes_caught_at_onset": 1,
                "episodes_caught_any_day": 1,
                "episode_onset_recall": 1.0
              }
            }
          },
          "MODEL_LOGREG": {
            "label": "L2 Logistic Regression (GFS+ICON+CAPE+Soil, 48h)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.125,
            "roc_auc": 0.9769,
            "brier": 0.00471,
            "brier_skill_vs_clim": -0.4129,
            "brier_skill_vs_wind": 0.1453,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 1265,
              "pr_auc_ci95": [
                0.0769,
                0.5
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0429,
                0.3333
              ],
              "brier_ci95": [
                0.0034,
                0.0117
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0032,
                0.0008
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.11908,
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
                "score_threshold_frozen_from_train": 0.04458,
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
            }
          },
          "MODEL_HGB": {
            "label": "Shallow Gradient Boosting (GFS+ICON+CAPE+Soil, 48h)",
            "n_days": 304,
            "n_positive_days": 1,
            "n_episodes": 1,
            "pr_auc": 0.0526,
            "roc_auc": 0.9406,
            "brier": 0.00403,
            "brier_skill_vs_clim": -0.21,
            "brier_skill_vs_wind": 0.268,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 1265,
              "pr_auc_ci95": [
                0.0345,
                0.2222
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0095,
                0.1084
              ],
              "brier_ci95": [
                0.0036,
                0.0123
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0042,
                0.0002
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.39526,
                "alerts_fired": 17,
                "alerts_per_year": 20.4,
                "tp_days": 0,
                "fp_days": 17,
                "fn_days": 1,
                "tn_days": 286,
                "false_alarms_per_year": 20.4,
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
                "score_threshold_frozen_from_train": 1.07862,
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
            }
          }
        },
        "test_2026_geo_sensitivity": {
          "core5_primary": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.0357,
              "roc_auc": 0.9158,
              "brier": 0.00551,
              "brier_skill_vs_clim": -0.6532,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0254,
                  0.1429
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0038,
                  0.0137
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
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1,
              "roc_auc": 0.9703,
              "brier": 0.00421,
              "brier_skill_vs_clim": -0.2618,
              "brier_skill_vs_wind": 0.2367,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0625,
                  0.375
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0282,
                  0.252
                ],
                "brier_ci95": [
                  0.0035,
                  0.0118
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0041,
                  0.0004
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.48041,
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
                  "score_threshold_frozen_from_train": 1.11579,
                  "alerts_fired": 33,
                  "alerts_per_year": 39.6,
                  "tp_days": 1,
                  "fp_days": 32,
                  "fn_days": 0,
                  "tn_days": 271,
                  "false_alarms_per_year": 38.4,
                  "precision": 0.0303,
                  "recall_days": 1.0,
                  "f1_days": 0.0588,
                  "false_alarm_ratio": 0.9697,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "excl1_100pct_sa": {
            "n_positive_days": 0,
            "n_episodes": 0,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 0,
              "n_episodes": 0,
              "pr_auc": 0.0,
              "roc_auc": 0.5,
              "brier": 0.00255,
              "brier_skill_vs_clim": -20.5829,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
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
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 0,
              "n_episodes": 0,
              "pr_auc": 0.0,
              "roc_auc": 0.5,
              "brier": 0.00156,
              "brier_skill_vs_clim": -12.2114,
              "brier_skill_vs_wind": 0.3879,
              "bootstrap_95ci": {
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
                  "score_threshold_frozen_from_train": 1.48041,
                  "alerts_fired": 12,
                  "alerts_per_year": 14.4,
                  "tp_days": 0,
                  "fp_days": 12,
                  "fn_days": 0,
                  "tn_days": 292,
                  "false_alarms_per_year": 14.4,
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
                  "score_threshold_frozen_from_train": 1.11579,
                  "alerts_fired": 33,
                  "alerts_per_year": 39.6,
                  "tp_days": 0,
                  "fp_days": 33,
                  "fn_days": 0,
                  "tn_days": 271,
                  "false_alarms_per_year": 39.6,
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
          "all10_abc": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.0357,
              "roc_auc": 0.9158,
              "brier": 0.00551,
              "brier_skill_vs_clim": -0.6532,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0254,
                  0.1429
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0038,
                  0.0137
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
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1,
              "roc_auc": 0.9703,
              "brier": 0.00421,
              "brier_skill_vs_clim": -0.2618,
              "brier_skill_vs_wind": 0.2367,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0625,
                  0.375
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0282,
                  0.252
                ],
                "brier_ci95": [
                  0.0035,
                  0.0118
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0041,
                  0.0004
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.48041,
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
                  "score_threshold_frozen_from_train": 1.11579,
                  "alerts_fired": 33,
                  "alerts_per_year": 39.6,
                  "tp_days": 1,
                  "fp_days": 32,
                  "fn_days": 0,
                  "tn_days": 271,
                  "false_alarms_per_year": 38.4,
                  "precision": 0.0303,
                  "recall_days": 1.0,
                  "f1_days": 0.0588,
                  "false_alarm_ratio": 0.9697,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "ibge26_exact_muni": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.0357,
              "roc_auc": 0.9158,
              "brier": 0.00551,
              "brier_skill_vs_clim": -0.6532,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0254,
                  0.1429
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0038,
                  0.0137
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
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1,
              "roc_auc": 0.9703,
              "brier": 0.00421,
              "brier_skill_vs_clim": -0.2618,
              "brier_skill_vs_wind": 0.2367,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0625,
                  0.375
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0282,
                  0.252
                ],
                "brier_ci95": [
                  0.0035,
                  0.0118
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0041,
                  0.0004
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.48041,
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
                  "score_threshold_frozen_from_train": 1.11579,
                  "alerts_fired": 33,
                  "alerts_per_year": 39.6,
                  "tp_days": 1,
                  "fp_days": 32,
                  "fn_days": 0,
                  "tn_days": 271,
                  "false_alarms_per_year": 38.4,
                  "precision": 0.0303,
                  "recall_days": 1.0,
                  "f1_days": 0.0588,
                  "false_alarm_ratio": 0.9697,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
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
          "logreg_C": 0.01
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
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.1097,
                0.2195
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.2792,
                -0.0254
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
            }
          },
          "BASE_WIND": {
            "label": "Simple Wind-Only Rule (GFS 24h Gust)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.298,
            "roc_auc": 0.6347,
            "brier": 0.08826,
            "brier_skill_vs_clim": 0.075,
            "brier_skill_vs_wind": 0.0,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.1945,
                0.4293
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
            }
          },
          "MODEL_SEVERITY": {
            "label": "Physics Severity Ridge (GFS+ICON+CAPE+Soil, 24h)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.3857,
            "roc_auc": 0.7868,
            "brier": 0.08341,
            "brier_skill_vs_clim": 0.1258,
            "brier_skill_vs_wind": 0.0549,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.2809,
                0.5132
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0277,
                0.1502
              ],
              "brier_ci95": [
                0.0641,
                0.1034
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0095,
                -0.0007
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.5164,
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
                "score_threshold_frozen_from_train": 1.07916,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 23,
                "fp_days": 26,
                "fn_days": 54,
                "tn_days": 609,
                "false_alarms_per_year": 13.3,
                "precision": 0.4694,
                "recall_days": 0.2987,
                "f1_days": 0.3651,
                "false_alarm_ratio": 0.5306,
                "episodes_total": 54,
                "episodes_caught_at_onset": 15,
                "episodes_caught_any_day": 18,
                "episode_onset_recall": 0.2778
              }
            }
          },
          "MODEL_LOGREG": {
            "label": "L2 Logistic Regression (GFS+ICON+CAPE+Soil, 24h)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.3635,
            "roc_auc": 0.7986,
            "brier": 0.08433,
            "brier_skill_vs_clim": 0.1162,
            "brier_skill_vs_wind": 0.0446,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.2649,
                0.4888
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0201,
                0.1528
              ],
              "brier_ci95": [
                0.0659,
                0.1033
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0099,
                0.0011
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.42051,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 9,
                "fp_days": 11,
                "fn_days": 68,
                "tn_days": 624,
                "false_alarms_per_year": 5.6,
                "precision": 0.45,
                "recall_days": 0.1169,
                "f1_days": 0.1856,
                "false_alarm_ratio": 0.55,
                "episodes_total": 54,
                "episodes_caught_at_onset": 6,
                "episodes_caught_any_day": 8,
                "episode_onset_recall": 0.1111
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.24614,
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
                "episodes_caught_at_onset": 13,
                "episodes_caught_any_day": 16,
                "episode_onset_recall": 0.2407
              }
            }
          },
          "MODEL_HGB": {
            "label": "Shallow Gradient Boosting (GFS+ICON+CAPE+Soil, 24h)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.3184,
            "roc_auc": 0.7935,
            "brier": 0.08599,
            "brier_skill_vs_clim": 0.0988,
            "brier_skill_vs_wind": 0.0258,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.2401,
                0.4524
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0614,
                0.1305
              ],
              "brier_ci95": [
                0.0669,
                0.1075
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0083,
                0.0036
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.4139,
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
                "episodes_caught_at_onset": 8,
                "episodes_caught_any_day": 10,
                "episode_onset_recall": 0.1481
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.12318,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 18,
                "fp_days": 31,
                "fn_days": 59,
                "tn_days": 604,
                "false_alarms_per_year": 15.9,
                "precision": 0.3673,
                "recall_days": 0.2338,
                "f1_days": 0.2857,
                "false_alarm_ratio": 0.6327,
                "episodes_total": 54,
                "episodes_caught_at_onset": 14,
                "episodes_caught_any_day": 16,
                "episode_onset_recall": 0.2593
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
            "brier_skill_vs_wind": 0.0518,
            "bootstrap_95ci": {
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
            }
          },
          "BASE_WIND": {
            "label": "Simple Wind-Only Rule (GFS 24h Gust)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.1552,
            "roc_auc": 0.5988,
            "brier": 0.07019,
            "brier_skill_vs_clim": -0.0546,
            "brier_skill_vs_wind": 0.0,
            "bootstrap_95ci": {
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
            }
          },
          "MODEL_SEVERITY": {
            "label": "Physics Severity Ridge (GFS+ICON+CAPE+Soil, 24h)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.1708,
            "roc_auc": 0.6177,
            "brier": 0.07271,
            "brier_skill_vs_clim": -0.0924,
            "brier_skill_vs_wind": -0.0358,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.0689,
                0.3324
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0288,
                0.0715
              ],
              "brier_ci95": [
                0.0507,
                0.096
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0031,
                0.0097
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.5164,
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
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.07916,
                "alerts_fired": 22,
                "alerts_per_year": 26.4,
                "tp_days": 4,
                "fp_days": 18,
                "fn_days": 18,
                "tn_days": 264,
                "false_alarms_per_year": 21.6,
                "precision": 0.1818,
                "recall_days": 0.1818,
                "f1_days": 0.1818,
                "false_alarm_ratio": 0.8182,
                "episodes_total": 21,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.1905
              }
            }
          },
          "MODEL_LOGREG": {
            "label": "L2 Logistic Regression (GFS+ICON+CAPE+Soil, 24h)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.1767,
            "roc_auc": 0.626,
            "brier": 0.07001,
            "brier_skill_vs_clim": -0.0519,
            "brier_skill_vs_wind": 0.0026,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.0724,
                0.3579
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0531,
                0.1295
              ],
              "brier_ci95": [
                0.0495,
                0.0917
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0057,
                0.0068
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.42051,
                "alerts_fired": 9,
                "alerts_per_year": 10.8,
                "tp_days": 3,
                "fp_days": 6,
                "fn_days": 19,
                "tn_days": 276,
                "false_alarms_per_year": 7.2,
                "precision": 0.3333,
                "recall_days": 0.1364,
                "f1_days": 0.1935,
                "false_alarm_ratio": 0.6667,
                "episodes_total": 21,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.1429
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.24614,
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
            }
          },
          "MODEL_HGB": {
            "label": "Shallow Gradient Boosting (GFS+ICON+CAPE+Soil, 24h)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.1449,
            "roc_auc": 0.6364,
            "brier": 0.07396,
            "brier_skill_vs_clim": -0.1112,
            "brier_skill_vs_wind": -0.0536,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.0689,
                0.2972
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0884,
                0.0689
              ],
              "brier_ci95": [
                0.052,
                0.0997
              ],
              "delta_brier_vs_wind_ci95": [
                -0.004,
                0.0153
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.4139,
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
                "score_threshold_frozen_from_train": 1.12318,
                "alerts_fired": 20,
                "alerts_per_year": 24.0,
                "tp_days": 4,
                "fp_days": 16,
                "fn_days": 18,
                "tn_days": 266,
                "false_alarms_per_year": 19.2,
                "precision": 0.2,
                "recall_days": 0.1818,
                "f1_days": 0.1905,
                "false_alarm_ratio": 0.8,
                "episodes_total": 21,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.1905
              }
            }
          }
        },
        "test_2026_geo_sensitivity": {
          "core5_primary": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.05,
              "roc_auc": 0.9373,
              "brier": 0.0221,
              "brier_skill_vs_clim": -1.0979,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0323,
                  0.2
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0167,
                  0.0308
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
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.125,
              "roc_auc": 0.9769,
              "brier": 0.02601,
              "brier_skill_vs_clim": -1.4692,
              "brier_skill_vs_wind": -0.177,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0769,
                  0.5
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0269,
                  0.3019
                ],
                "brier_ci95": [
                  0.0175,
                  0.0368
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0031,
                  0.0096
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5164,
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
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.07916,
                  "alerts_fired": 22,
                  "alerts_per_year": 26.4,
                  "tp_days": 1,
                  "fp_days": 21,
                  "fn_days": 0,
                  "tn_days": 282,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0455,
                  "recall_days": 1.0,
                  "f1_days": 0.087,
                  "false_alarm_ratio": 0.9545,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "excl1_100pct_sa": {
            "n_positive_days": 0,
            "n_episodes": 0,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 0,
              "n_episodes": 0,
              "pr_auc": 0.0,
              "roc_auc": 0.5,
              "brier": 0.02059,
              "brier_skill_vs_clim": -1.5679,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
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
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 0,
              "n_episodes": 0,
              "pr_auc": 0.0,
              "roc_auc": 0.5,
              "brier": 0.02595,
              "brier_skill_vs_clim": -2.2368,
              "brier_skill_vs_wind": -0.2605,
              "bootstrap_95ci": {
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
                  "score_threshold_frozen_from_train": 1.5164,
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
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.07916,
                  "alerts_fired": 22,
                  "alerts_per_year": 26.4,
                  "tp_days": 0,
                  "fp_days": 22,
                  "fn_days": 0,
                  "tn_days": 282,
                  "false_alarms_per_year": 26.4,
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
          "all10_abc": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.05,
              "roc_auc": 0.9373,
              "brier": 0.0221,
              "brier_skill_vs_clim": -1.0979,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0323,
                  0.2
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0167,
                  0.0308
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
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.125,
              "roc_auc": 0.9769,
              "brier": 0.02601,
              "brier_skill_vs_clim": -1.4692,
              "brier_skill_vs_wind": -0.177,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0769,
                  0.5
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0269,
                  0.3019
                ],
                "brier_ci95": [
                  0.0175,
                  0.0368
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0031,
                  0.0096
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5164,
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
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.07916,
                  "alerts_fired": 22,
                  "alerts_per_year": 26.4,
                  "tp_days": 1,
                  "fp_days": 21,
                  "fn_days": 0,
                  "tn_days": 282,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0455,
                  "recall_days": 1.0,
                  "f1_days": 0.087,
                  "false_alarm_ratio": 0.9545,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "ibge26_exact_muni": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.05,
              "roc_auc": 0.9373,
              "brier": 0.0221,
              "brier_skill_vs_clim": -1.0979,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0323,
                  0.2
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.0167,
                  0.0308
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
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.125,
              "roc_auc": 0.9769,
              "brier": 0.02601,
              "brier_skill_vs_clim": -1.4692,
              "brier_skill_vs_wind": -0.177,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0769,
                  0.5
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0269,
                  0.3019
                ],
                "brier_ci95": [
                  0.0175,
                  0.0368
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0031,
                  0.0096
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.5164,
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
                "watch_alert_25yr": {
                  "score_threshold_frozen_from_train": 1.07916,
                  "alerts_fired": 22,
                  "alerts_per_year": 26.4,
                  "tp_days": 1,
                  "fp_days": 21,
                  "fn_days": 0,
                  "tn_days": 282,
                  "false_alarms_per_year": 25.2,
                  "precision": 0.0455,
                  "recall_days": 1.0,
                  "f1_days": 0.087,
                  "false_alarm_ratio": 0.9545,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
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
          "logreg_C": 0.05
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
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.1097,
                0.2195
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.2558,
                -0.0158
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
            }
          },
          "BASE_WIND": {
            "label": "Simple Wind-Only Rule (GFS 48h Gust)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.2766,
            "roc_auc": 0.6841,
            "brier": 0.08913,
            "brier_skill_vs_clim": 0.0659,
            "brier_skill_vs_wind": 0.0,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.1776,
                0.4161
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
            }
          },
          "MODEL_SEVERITY": {
            "label": "Physics Severity Ridge (GFS+ICON+CAPE+Soil, 48h)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.3516,
            "roc_auc": 0.7983,
            "brier": 0.0843,
            "brier_skill_vs_clim": 0.1165,
            "brier_skill_vs_wind": 0.0541,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.2554,
                0.502
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0238,
                0.1565
              ],
              "brier_ci95": [
                0.0654,
                0.1036
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0101,
                -0.0008
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.48041,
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
                "score_threshold_frozen_from_train": 1.11579,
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
                "episodes_caught_at_onset": 12,
                "episodes_caught_any_day": 16,
                "episode_onset_recall": 0.2222
              }
            }
          },
          "MODEL_LOGREG": {
            "label": "L2 Logistic Regression (GFS+ICON+CAPE+Soil, 48h)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.3611,
            "roc_auc": 0.8035,
            "brier": 0.08411,
            "brier_skill_vs_clim": 0.1185,
            "brier_skill_vs_wind": 0.0562,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.2575,
                0.4971
              ],
              "delta_pr_auc_vs_wind_ci95": [
                0.0138,
                0.1665
              ],
              "brier_ci95": [
                0.0663,
                0.1023
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0126,
                0.0005
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.54892,
                "alerts_fired": 20,
                "alerts_per_year": 10.3,
                "tp_days": 12,
                "fp_days": 8,
                "fn_days": 65,
                "tn_days": 627,
                "false_alarms_per_year": 4.1,
                "precision": 0.6,
                "recall_days": 0.1558,
                "f1_days": 0.2474,
                "false_alarm_ratio": 0.4,
                "episodes_total": 54,
                "episodes_caught_at_onset": 7,
                "episodes_caught_any_day": 9,
                "episode_onset_recall": 0.1296
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.31597,
                "alerts_fired": 49,
                "alerts_per_year": 25.1,
                "tp_days": 18,
                "fp_days": 31,
                "fn_days": 59,
                "tn_days": 604,
                "false_alarms_per_year": 15.9,
                "precision": 0.3673,
                "recall_days": 0.2338,
                "f1_days": 0.2857,
                "false_alarm_ratio": 0.6327,
                "episodes_total": 54,
                "episodes_caught_at_onset": 11,
                "episodes_caught_any_day": 15,
                "episode_onset_recall": 0.2037
              }
            }
          },
          "MODEL_HGB": {
            "label": "Shallow Gradient Boosting (GFS+ICON+CAPE+Soil, 48h)",
            "n_days": 712,
            "n_positive_days": 77,
            "n_episodes": 54,
            "pr_auc": 0.3315,
            "roc_auc": 0.7823,
            "brier": 0.08581,
            "brier_skill_vs_clim": 0.1007,
            "brier_skill_vs_wind": 0.0372,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.2392,
                0.4705
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0259,
                0.1499
              ],
              "brier_ci95": [
                0.0672,
                0.1065
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0091,
                0.0024
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.39526,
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
                "score_threshold_frozen_from_train": 1.07862,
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
            "brier_skill_vs_wind": 0.083,
            "bootstrap_95ci": {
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
                -0.0154,
                0.003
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
            }
          },
          "BASE_WIND": {
            "label": "Simple Wind-Only Rule (GFS 48h Gust)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.15,
            "roc_auc": 0.5845,
            "brier": 0.07258,
            "brier_skill_vs_clim": -0.0905,
            "brier_skill_vs_wind": 0.0,
            "bootstrap_95ci": {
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
            }
          },
          "MODEL_SEVERITY": {
            "label": "Physics Severity Ridge (GFS+ICON+CAPE+Soil, 48h)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.1412,
            "roc_auc": 0.6146,
            "brier": 0.07769,
            "brier_skill_vs_clim": -0.1673,
            "brier_skill_vs_wind": -0.0704,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.0709,
                0.2842
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0755,
                0.061
              ],
              "brier_ci95": [
                0.0552,
                0.1002
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0024,
                0.014
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.48041,
                "alerts_fired": 12,
                "alerts_per_year": 14.4,
                "tp_days": 3,
                "fp_days": 9,
                "fn_days": 19,
                "tn_days": 273,
                "false_alarms_per_year": 10.8,
                "precision": 0.25,
                "recall_days": 0.1364,
                "f1_days": 0.1765,
                "false_alarm_ratio": 0.75,
                "episodes_total": 21,
                "episodes_caught_at_onset": 3,
                "episodes_caught_any_day": 3,
                "episode_onset_recall": 0.1429
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.11579,
                "alerts_fired": 33,
                "alerts_per_year": 39.6,
                "tp_days": 5,
                "fp_days": 28,
                "fn_days": 17,
                "tn_days": 254,
                "false_alarms_per_year": 33.6,
                "precision": 0.1515,
                "recall_days": 0.2273,
                "f1_days": 0.1818,
                "false_alarm_ratio": 0.8485,
                "episodes_total": 21,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 5,
                "episode_onset_recall": 0.2381
              }
            }
          },
          "MODEL_LOGREG": {
            "label": "L2 Logistic Regression (GFS+ICON+CAPE+Soil, 48h)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.1726,
            "roc_auc": 0.6065,
            "brier": 0.07981,
            "brier_skill_vs_clim": -0.1992,
            "brier_skill_vs_wind": -0.0997,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.075,
                0.3276
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0538,
                0.1191
              ],
              "brier_ci95": [
                0.0581,
                0.1026
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0018,
                0.0186
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 0.54892,
                "alerts_fired": 12,
                "alerts_per_year": 14.4,
                "tp_days": 4,
                "fp_days": 8,
                "fn_days": 18,
                "tn_days": 274,
                "false_alarms_per_year": 9.6,
                "precision": 0.3333,
                "recall_days": 0.1818,
                "f1_days": 0.2353,
                "false_alarm_ratio": 0.6667,
                "episodes_total": 21,
                "episodes_caught_at_onset": 4,
                "episodes_caught_any_day": 4,
                "episode_onset_recall": 0.1905
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 0.31597,
                "alerts_fired": 29,
                "alerts_per_year": 34.8,
                "tp_days": 5,
                "fp_days": 24,
                "fn_days": 17,
                "tn_days": 258,
                "false_alarms_per_year": 28.8,
                "precision": 0.1724,
                "recall_days": 0.2273,
                "f1_days": 0.1961,
                "false_alarm_ratio": 0.8276,
                "episodes_total": 21,
                "episodes_caught_at_onset": 5,
                "episodes_caught_any_day": 5,
                "episode_onset_recall": 0.2381
              }
            }
          },
          "MODEL_HGB": {
            "label": "Shallow Gradient Boosting (GFS+ICON+CAPE+Soil, 48h)",
            "n_days": 304,
            "n_positive_days": 22,
            "n_episodes": 21,
            "pr_auc": 0.1434,
            "roc_auc": 0.6294,
            "brier": 0.07529,
            "brier_skill_vs_clim": -0.1312,
            "brier_skill_vs_wind": -0.0374,
            "bootstrap_95ci": {
              "block_len_days": 7,
              "n_valid_draws": 2000,
              "pr_auc_ci95": [
                0.0775,
                0.2838
              ],
              "delta_pr_auc_vs_wind_ci95": [
                -0.0862,
                0.0893
              ],
              "brier_ci95": [
                0.0527,
                0.0982
              ],
              "delta_brier_vs_wind_ci95": [
                -0.0073,
                0.0148
              ]
            },
            "operating_tiers": {
              "high_alert_10yr": {
                "score_threshold_frozen_from_train": 1.39526,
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
              },
              "watch_alert_25yr": {
                "score_threshold_frozen_from_train": 1.07862,
                "alerts_fired": 32,
                "alerts_per_year": 38.4,
                "tp_days": 6,
                "fp_days": 26,
                "fn_days": 16,
                "tn_days": 256,
                "false_alarms_per_year": 31.2,
                "precision": 0.1875,
                "recall_days": 0.2727,
                "f1_days": 0.2222,
                "false_alarm_ratio": 0.8125,
                "episodes_total": 21,
                "episodes_caught_at_onset": 6,
                "episodes_caught_any_day": 6,
                "episode_onset_recall": 0.2857
              }
            }
          }
        },
        "test_2026_geo_sensitivity": {
          "core5_primary": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.0357,
              "roc_auc": 0.9158,
              "brier": 0.02442,
              "brier_skill_vs_clim": -1.3179,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0254,
                  0.1429
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.018,
                  0.0338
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
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1,
              "roc_auc": 0.9703,
              "brier": 0.03268,
              "brier_skill_vs_clim": -2.1021,
              "brier_skill_vs_wind": -0.3383,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0625,
                  0.375
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0282,
                  0.252
                ],
                "brier_ci95": [
                  0.0216,
                  0.0461
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0012,
                  0.0175
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.48041,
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
                  "score_threshold_frozen_from_train": 1.11579,
                  "alerts_fired": 33,
                  "alerts_per_year": 39.6,
                  "tp_days": 1,
                  "fp_days": 32,
                  "fn_days": 0,
                  "tn_days": 271,
                  "false_alarms_per_year": 38.4,
                  "precision": 0.0303,
                  "recall_days": 1.0,
                  "f1_days": 0.0588,
                  "false_alarm_ratio": 0.9697,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "excl1_100pct_sa": {
            "n_positive_days": 0,
            "n_episodes": 0,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 0,
              "n_episodes": 0,
              "pr_auc": 0.0,
              "roc_auc": 0.5,
              "brier": 0.02282,
              "brier_skill_vs_clim": -1.846,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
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
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 0,
              "n_episodes": 0,
              "pr_auc": 0.0,
              "roc_auc": 0.5,
              "brier": 0.03284,
              "brier_skill_vs_clim": -3.0961,
              "brier_skill_vs_wind": -0.4393,
              "bootstrap_95ci": {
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
                  "score_threshold_frozen_from_train": 1.48041,
                  "alerts_fired": 12,
                  "alerts_per_year": 14.4,
                  "tp_days": 0,
                  "fp_days": 12,
                  "fn_days": 0,
                  "tn_days": 292,
                  "false_alarms_per_year": 14.4,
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
                  "score_threshold_frozen_from_train": 1.11579,
                  "alerts_fired": 33,
                  "alerts_per_year": 39.6,
                  "tp_days": 0,
                  "fp_days": 33,
                  "fn_days": 0,
                  "tn_days": 271,
                  "false_alarms_per_year": 39.6,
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
          "all10_abc": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.0357,
              "roc_auc": 0.9158,
              "brier": 0.02442,
              "brier_skill_vs_clim": -1.3179,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0254,
                  0.1429
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.018,
                  0.0338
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
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1,
              "roc_auc": 0.9703,
              "brier": 0.03268,
              "brier_skill_vs_clim": -2.1021,
              "brier_skill_vs_wind": -0.3383,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0625,
                  0.375
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0282,
                  0.252
                ],
                "brier_ci95": [
                  0.0216,
                  0.0461
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0012,
                  0.0175
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.48041,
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
                  "score_threshold_frozen_from_train": 1.11579,
                  "alerts_fired": 33,
                  "alerts_per_year": 39.6,
                  "tp_days": 1,
                  "fp_days": 32,
                  "fn_days": 0,
                  "tn_days": 271,
                  "false_alarms_per_year": 38.4,
                  "precision": 0.0303,
                  "recall_days": 1.0,
                  "f1_days": 0.0588,
                  "false_alarm_ratio": 0.9697,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
                }
              }
            }
          },
          "ibge26_exact_muni": {
            "n_positive_days": 1,
            "n_episodes": 1,
            "BASE_WIND": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.0357,
              "roc_auc": 0.9158,
              "brier": 0.02442,
              "brier_skill_vs_clim": -1.3179,
              "brier_skill_vs_wind": 0.0,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0254,
                  0.1429
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0,
                  0.0
                ],
                "brier_ci95": [
                  0.018,
                  0.0338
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
              }
            },
            "MODEL_SEVERITY": {
              "n_days": 304,
              "n_positive_days": 1,
              "n_episodes": 1,
              "pr_auc": 0.1,
              "roc_auc": 0.9703,
              "brier": 0.03268,
              "brier_skill_vs_clim": -2.1021,
              "brier_skill_vs_wind": -0.3383,
              "bootstrap_95ci": {
                "block_len_days": 7,
                "n_valid_draws": 1265,
                "pr_auc_ci95": [
                  0.0625,
                  0.375
                ],
                "delta_pr_auc_vs_wind_ci95": [
                  0.0282,
                  0.252
                ],
                "brier_ci95": [
                  0.0216,
                  0.0461
                ],
                "delta_brier_vs_wind_ci95": [
                  -0.0012,
                  0.0175
                ]
              },
              "operating_tiers": {
                "high_alert_10yr": {
                  "score_threshold_frozen_from_train": 1.48041,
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
                  "score_threshold_frozen_from_train": 1.11579,
                  "alerts_fired": 33,
                  "alerts_per_year": 39.6,
                  "tp_days": 1,
                  "fp_days": 32,
                  "fn_days": 0,
                  "tn_days": 271,
                  "false_alarms_per_year": 38.4,
                  "precision": 0.0303,
                  "recall_days": 1.0,
                  "f1_days": 0.0588,
                  "false_alarm_ratio": 0.9697,
                  "episodes_total": 1,
                  "episodes_caught_at_onset": 1,
                  "episodes_caught_any_day": 1,
                  "episode_onset_recall": 1.0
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
          }
        },
        "MODEL_SEVERITY": {
          "n_days": 365,
          "n_positive_days": 8,
          "n_episodes": 4,
          "pr_auc": 0.5026,
          "roc_auc": 0.8999,
          "brier": 0.02122,
          "brier_skill_vs_clim": 0.0104,
          "brier_skill_vs_wind": -0.335,
          "bootstrap_95ci": {
            "block_len_days": 7,
            "n_valid_draws": 1985,
            "pr_auc_ci95": [
              0.0335,
              0.8814
            ],
            "delta_pr_auc_vs_wind_ci95": [
              -0.0268,
              0.1245
            ],
            "brier_ci95": [
              0.0029,
              0.05
            ],
            "delta_brier_vs_wind_ci95": [
              -0.0028,
              0.0176
            ]
          },
          "operating_tiers": {
            "high_alert_10yr": {
              "score_threshold_frozen_from_train": 1.48087,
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
              "score_threshold_frozen_from_train": 1.06773,
              "alerts_fired": 17,
              "alerts_per_year": 17.0,
              "tp_days": 4,
              "fp_days": 13,
              "fn_days": 4,
              "tn_days": 344,
              "false_alarms_per_year": 13.0,
              "precision": 0.2353,
              "recall_days": 0.5,
              "f1_days": 0.32,
              "false_alarm_ratio": 0.7647,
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
          }
        },
        "MODEL_SEVERITY": {
          "n_days": 365,
          "n_positive_days": 8,
          "n_episodes": 4,
          "pr_auc": 0.5573,
          "roc_auc": 0.9142,
          "brier": 0.02126,
          "brier_skill_vs_clim": 0.0088,
          "brier_skill_vs_wind": -0.2617,
          "bootstrap_95ci": {
            "block_len_days": 7,
            "n_valid_draws": 1985,
            "pr_auc_ci95": [
              0.0357,
              0.8527
            ],
            "delta_pr_auc_vs_wind_ci95": [
              -0.1358,
              0.3853
            ],
            "brier_ci95": [
              0.0029,
              0.0501
            ],
            "delta_brier_vs_wind_ci95": [
              -0.0009,
              0.0127
            ]
          },
          "operating_tiers": {
            "high_alert_10yr": {
              "score_threshold_frozen_from_train": 1.38523,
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
              "score_threshold_frozen_from_train": 1.03902,
              "alerts_fired": 18,
              "alerts_per_year": 18.0,
              "tp_days": 5,
              "fp_days": 13,
              "fn_days": 3,
              "tn_days": 344,
              "false_alarms_per_year": 13.0,
              "precision": 0.2778,
              "recall_days": 0.625,
              "f1_days": 0.3846,
              "false_alarm_ratio": 0.7222,
              "episodes_total": 4,
              "episodes_caught_at_onset": 2,
              "episodes_caught_any_day": 2,
              "episode_onset_recall": 0.5
            }
          }
        }
      }
    },
    "major_events_2026_postmortem": [
      {
        "date": "2026-01-19",
        "is_med_core5": true,
        "is_med_ibge26_exact": true,
        "core5_saidi_min": 15.34,
        "core5_chi": 81973.0,
        "core5_affected_uc": 26150,
        "ibge26_saidi_min": 21.63,
        "ibge26_affected_uc": 35568,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 90.7,
        "aneel_expurgo_rows": 62,
        "gfs_24h_gust_kmh": 44.6,
        "icon_24h_gust_kmh": 50.0,
        "gfs_24h_cape": 660.0,
        "soil_lag1": 0.409,
        "p_sev_24h": 0.0975,
        "p_sev_48h": 0.0981,
        "caught_24h_high": true,
        "caught_24h_watch": true,
        "caught_48h_watch": true,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": true
      }
    ],
    "elevated_events_2026_postmortem": [
      {
        "date": "2026-01-19",
        "is_med_core5": true,
        "core5_saidi_min": 15.34,
        "core5_chi": 81973.0,
        "core5_affected_uc": 26150,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 90.7,
        "gfs_24h_gust_kmh": 44.6,
        "icon_24h_gust_kmh": 50.0,
        "gfs_24h_cape": 660.0,
        "soil_lag1": 0.409,
        "caught_24h_high": true,
        "caught_24h_watch": true,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": true
      },
      {
        "date": "2026-03-17",
        "is_med_core5": false,
        "core5_saidi_min": 10.96,
        "core5_chi": 58581.0,
        "core5_affected_uc": 237854,
        "dominant_cause": "third_party_other",
        "weather_chi_share_pct": 0.3,
        "gfs_24h_gust_kmh": 17.6,
        "icon_24h_gust_kmh": 35.6,
        "gfs_24h_cape": 360.0,
        "soil_lag1": 0.25,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-01-20",
        "is_med_core5": false,
        "core5_saidi_min": 8.82,
        "core5_chi": 47124.0,
        "core5_affected_uc": 9963,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 93.0,
        "gfs_24h_gust_kmh": 36.4,
        "icon_24h_gust_kmh": 43.2,
        "gfs_24h_cape": 60.0,
        "soil_lag1": 0.408,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-10-24",
        "is_med_core5": false,
        "core5_saidi_min": 5.6,
        "core5_chi": 29934.0,
        "core5_affected_uc": 21059,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 79.8,
        "gfs_24h_gust_kmh": 25.9,
        "icon_24h_gust_kmh": 41.8,
        "gfs_24h_cape": 1000.0,
        "soil_lag1": 0.334,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-09-01",
        "is_med_core5": false,
        "core5_saidi_min": 5.58,
        "core5_chi": 29820.0,
        "core5_affected_uc": 18711,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 98.7,
        "gfs_24h_gust_kmh": 83.5,
        "icon_24h_gust_kmh": 69.1,
        "gfs_24h_cape": 620.0,
        "soil_lag1": 0.4,
        "caught_24h_high": true,
        "caught_24h_watch": true,
        "wind_baseline_24h_high": true,
        "wind_baseline_24h_watch": true
      },
      {
        "date": "2026-03-27",
        "is_med_core5": false,
        "core5_saidi_min": 5.08,
        "core5_chi": 27127.0,
        "core5_affected_uc": 13525,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 95.8,
        "gfs_24h_gust_kmh": 18.7,
        "icon_24h_gust_kmh": 34.9,
        "gfs_24h_cape": 550.0,
        "soil_lag1": 0.204,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-09-19",
        "is_med_core5": false,
        "core5_saidi_min": 4.73,
        "core5_chi": 25278.0,
        "core5_affected_uc": 4750,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 68.2,
        "gfs_24h_gust_kmh": 34.2,
        "icon_24h_gust_kmh": 27.0,
        "gfs_24h_cape": 110.0,
        "soil_lag1": 0.362,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-01-08",
        "is_med_core5": false,
        "core5_saidi_min": 4.7,
        "core5_chi": 25109.0,
        "core5_affected_uc": 6380,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 97.6,
        "gfs_24h_gust_kmh": 36.4,
        "icon_24h_gust_kmh": 31.0,
        "gfs_24h_cape": 1240.0,
        "soil_lag1": 0.24,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-01-27",
        "is_med_core5": false,
        "core5_saidi_min": 4.7,
        "core5_chi": 25098.0,
        "core5_affected_uc": 17784,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 96.9,
        "gfs_24h_gust_kmh": 14.4,
        "icon_24h_gust_kmh": 35.6,
        "gfs_24h_cape": 1780.0,
        "soil_lag1": 0.353,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-09-26",
        "is_med_core5": false,
        "core5_saidi_min": 4.49,
        "core5_chi": 24013.0,
        "core5_affected_uc": 14912,
        "dominant_cause": "third_party_other",
        "weather_chi_share_pct": 27.6,
        "gfs_24h_gust_kmh": 15.8,
        "icon_24h_gust_kmh": 25.2,
        "gfs_24h_cape": 1260.0,
        "soil_lag1": 0.357,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-09-11",
        "is_med_core5": false,
        "core5_saidi_min": 3.97,
        "core5_chi": 21187.0,
        "core5_affected_uc": 50504,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 88.7,
        "gfs_24h_gust_kmh": 50.0,
        "icon_24h_gust_kmh": 60.8,
        "gfs_24h_cape": 1620.0,
        "soil_lag1": 0.407,
        "caught_24h_high": true,
        "caught_24h_watch": true,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": true
      },
      {
        "date": "2026-07-29",
        "is_med_core5": false,
        "core5_saidi_min": 3.83,
        "core5_chi": 20487.0,
        "core5_affected_uc": 11840,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 77.7,
        "gfs_24h_gust_kmh": 43.9,
        "icon_24h_gust_kmh": 43.6,
        "gfs_24h_cape": 40.0,
        "soil_lag1": 0.178,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": true
      },
      {
        "date": "2026-01-02",
        "is_med_core5": false,
        "core5_saidi_min": 3.79,
        "core5_chi": 20277.0,
        "core5_affected_uc": 38643,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 99.1,
        "gfs_24h_gust_kmh": 36.7,
        "icon_24h_gust_kmh": 54.4,
        "gfs_24h_cape": 1460.0,
        "soil_lag1": 0.371,
        "caught_24h_high": false,
        "caught_24h_watch": true,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-10-09",
        "is_med_core5": false,
        "core5_saidi_min": 3.65,
        "core5_chi": 19520.0,
        "core5_affected_uc": 9006,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 50.2,
        "gfs_24h_gust_kmh": 19.4,
        "icon_24h_gust_kmh": 29.2,
        "gfs_24h_cape": 1470.0,
        "soil_lag1": 0.338,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-08-15",
        "is_med_core5": false,
        "core5_saidi_min": 3.6,
        "core5_chi": 19259.0,
        "core5_affected_uc": 22492,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 90.0,
        "gfs_24h_gust_kmh": 16.6,
        "icon_24h_gust_kmh": 28.4,
        "gfs_24h_cape": 400.0,
        "soil_lag1": 0.182,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-05-10",
        "is_med_core5": false,
        "core5_saidi_min": 3.36,
        "core5_chi": 17966.0,
        "core5_affected_uc": 10485,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 93.6,
        "gfs_24h_gust_kmh": 26.3,
        "icon_24h_gust_kmh": 30.6,
        "gfs_24h_cape": 40.0,
        "soil_lag1": 0.18,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-04-27",
        "is_med_core5": false,
        "core5_saidi_min": 3.22,
        "core5_chi": 17218.0,
        "core5_affected_uc": 5320,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 90.8,
        "gfs_24h_gust_kmh": 25.6,
        "icon_24h_gust_kmh": 46.1,
        "gfs_24h_cape": 200.0,
        "soil_lag1": 0.182,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-01-24",
        "is_med_core5": false,
        "core5_saidi_min": 3.13,
        "core5_chi": 16707.0,
        "core5_affected_uc": 4627,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 88.5,
        "gfs_24h_gust_kmh": 19.8,
        "icon_24h_gust_kmh": 34.9,
        "gfs_24h_cape": 660.0,
        "soil_lag1": 0.392,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-02-22",
        "is_med_core5": false,
        "core5_saidi_min": 3.08,
        "core5_chi": 16435.0,
        "core5_affected_uc": 19951,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 94.9,
        "gfs_24h_gust_kmh": 31.7,
        "icon_24h_gust_kmh": 42.1,
        "gfs_24h_cape": 490.0,
        "soil_lag1": 0.213,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-03-04",
        "is_med_core5": false,
        "core5_saidi_min": 3.06,
        "core5_chi": 16355.0,
        "core5_affected_uc": 8114,
        "dominant_cause": "equipment_failure",
        "weather_chi_share_pct": 28.0,
        "gfs_24h_gust_kmh": 14.4,
        "icon_24h_gust_kmh": 33.8,
        "gfs_24h_cape": 10.0,
        "soil_lag1": 0.229,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-10-14",
        "is_med_core5": false,
        "core5_saidi_min": 3.04,
        "core5_chi": 16247.0,
        "core5_affected_uc": 22271,
        "dominant_cause": "overload",
        "weather_chi_share_pct": 5.1,
        "gfs_24h_gust_kmh": 26.6,
        "icon_24h_gust_kmh": 37.8,
        "gfs_24h_cape": 1180.0,
        "soil_lag1": 0.38,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      },
      {
        "date": "2026-07-27",
        "is_med_core5": false,
        "core5_saidi_min": 3.03,
        "core5_chi": 16190.0,
        "core5_affected_uc": 61354,
        "dominant_cause": "third_party_other",
        "weather_chi_share_pct": 0.1,
        "gfs_24h_gust_kmh": 14.0,
        "icon_24h_gust_kmh": 17.6,
        "gfs_24h_cape": 0.0,
        "soil_lag1": 0.31,
        "caught_24h_high": false,
        "caught_24h_watch": false,
        "wind_baseline_24h_high": false,
        "wind_baseline_24h_watch": false
      }
    ],
    "major_events_2024_2025_train": [
      {
        "date": "2024-01-31",
        "core5_saidi_min": 19.11,
        "core5_chi": 99816.0,
        "core5_affected_uc": 20438,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 81.5
      },
      {
        "date": "2024-10-11",
        "core5_saidi_min": 403.43,
        "core5_chi": 2106724.0,
        "core5_affected_uc": 95114,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 99.9
      },
      {
        "date": "2024-10-12",
        "core5_saidi_min": 202.08,
        "core5_chi": 1055257.0,
        "core5_affected_uc": 32398,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 99.8
      },
      {
        "date": "2024-10-13",
        "core5_saidi_min": 25.6,
        "core5_chi": 133678.0,
        "core5_affected_uc": 7670,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 97.6
      },
      {
        "date": "2024-12-20",
        "core5_saidi_min": 52.47,
        "core5_chi": 274007.0,
        "core5_affected_uc": 25944,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 99.6
      },
      {
        "date": "2024-12-21",
        "core5_saidi_min": 13.71,
        "core5_chi": 71584.0,
        "core5_affected_uc": 27423,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 98.2
      },
      {
        "date": "2025-03-31",
        "core5_saidi_min": 34.61,
        "core5_chi": 183203.0,
        "core5_affected_uc": 42046,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 93.0
      },
      {
        "date": "2025-09-22",
        "core5_saidi_min": 52.24,
        "core5_chi": 276522.0,
        "core5_affected_uc": 227639,
        "dominant_cause": "third_party_other",
        "weather_chi_share_pct": 45.7
      },
      {
        "date": "2025-10-19",
        "core5_saidi_min": 14.21,
        "core5_chi": 75216.0,
        "core5_affected_uc": 25975,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 98.8
      },
      {
        "date": "2025-12-09",
        "core5_saidi_min": 45.83,
        "core5_chi": 242632.0,
        "core5_affected_uc": 13643,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 95.5
      },
      {
        "date": "2025-12-10",
        "core5_saidi_min": 229.2,
        "core5_chi": 1213323.0,
        "core5_affected_uc": 72031,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 99.8
      },
      {
        "date": "2025-12-11",
        "core5_saidi_min": 46.63,
        "core5_chi": 246839.0,
        "core5_affected_uc": 31925,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 99.5
      },
      {
        "date": "2025-12-12",
        "core5_saidi_min": 41.55,
        "core5_chi": 219953.0,
        "core5_affected_uc": 22972,
        "dominant_cause": "weather_tree_lightning",
        "weather_chi_share_pct": 99.3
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
          "era5_soil_0_7_lag1",
          "era5_soil_7_28_lag1",
          "era5_rain_3d_lag1",
          "era5_rain_7d_lag1",
          "gust_x_soil_day1",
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
          0.263062,
          0.329896,
          4.0,
          15.1,
          8.769869,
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
          0.286908,
          0.352865,
          10.63427,
          24.687079,
          9.877723,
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
          0.099304,
          0.057852,
          16.172443,
          30.317395,
          4.277381,
          0.715519,
          0.698114
        ],
        "ridge_coef": [
          0.051732,
          0.048051,
          0.036877,
          -0.048089,
          0.102097,
          0.026544,
          0.069798,
          0.022479,
          0.054141,
          -0.005288,
          0.015422,
          -0.022266,
          0.012386,
          -0.012065,
          0.05446,
          -0.009456,
          0.016315
        ],
        "ridge_intercept": 0.649526,
        "platt_coef": 2.382048,
        "platt_intercept": -5.890476,
        "cutoffs": {
          "high_alert_10yr": 1.516399,
          "watch_alert_25yr": 1.079162
        },
        "wind_baseline_cutoffs_kmh": {
          "high_alert_10yr": 50.99,
          "watch_alert_25yr": 41.53
        },
        "feature_importance_abs_std": [
          {
            "feature": "gfs_day1_gust_h45",
            "std_coef": 0.1021
          },
          {
            "feature": "icon_day1_precip_sum",
            "std_coef": 0.0698
          },
          {
            "feature": "gust_x_soil_day1",
            "std_coef": 0.0545
          },
          {
            "feature": "gfs_day1_cape_max",
            "std_coef": 0.0541
          },
          {
            "feature": "gfs_day1_gust_max",
            "std_coef": 0.0517
          },
          {
            "feature": "icon_day1_gust_max",
            "std_coef": 0.0481
          },
          {
            "feature": "ens_day1_gust_spread",
            "std_coef": -0.0481
          },
          {
            "feature": "ens_day1_gust_max",
            "std_coef": 0.0369
          },
          {
            "feature": "gfs_day1_precip_sum",
            "std_coef": 0.0265
          },
          {
            "feature": "ens_day1_precip_1h_max",
            "std_coef": 0.0225
          },
          {
            "feature": "era5_soil_7_28_lag1",
            "std_coef": -0.0223
          },
          {
            "feature": "cos_doy",
            "std_coef": 0.0163
          },
          {
            "feature": "era5_soil_0_7_lag1",
            "std_coef": 0.0154
          },
          {
            "feature": "era5_rain_3d_lag1",
            "std_coef": 0.0124
          },
          {
            "feature": "era5_rain_7d_lag1",
            "std_coef": -0.0121
          },
          {
            "feature": "sin_doy",
            "std_coef": -0.0095
          },
          {
            "feature": "gfs_day1_temp_max",
            "std_coef": -0.0053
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
          "era5_soil_0_7_lag2",
          "era5_soil_7_28_lag2",
          "era5_rain_3d_lag2",
          "era5_rain_7d_lag2",
          "gust_x_soil_day2",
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
          0.263062,
          0.329958,
          4.0,
          15.1,
          8.737575,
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
          0.286964,
          0.353046,
          10.577809,
          24.686657,
          9.743762,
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
          0.099344,
          0.057915,
          16.124215,
          30.316951,
          3.912194,
          0.715519,
          0.698114
        ],
        "ridge_coef": [
          0.04754,
          0.071516,
          0.042001,
          -0.063395,
          0.085592,
          0.042658,
          0.053059,
          0.059137,
          0.046542,
          -0.002324,
          0.012939,
          -0.011235,
          0.00264,
          -0.00566,
          0.024637,
          -0.005275,
          0.014743
        ],
        "ridge_intercept": 0.649526,
        "platt_coef": 2.20544,
        "platt_intercept": -5.729892,
        "cutoffs": {
          "high_alert_10yr": 1.480413,
          "watch_alert_25yr": 1.115787
        },
        "wind_baseline_cutoffs_kmh": {
          "high_alert_10yr": 52.6,
          "watch_alert_25yr": 42.6
        },
        "feature_importance_abs_std": [
          {
            "feature": "gfs_day2_gust_h45",
            "std_coef": 0.0856
          },
          {
            "feature": "icon_day2_gust_max",
            "std_coef": 0.0715
          },
          {
            "feature": "ens_day2_gust_spread",
            "std_coef": -0.0634
          },
          {
            "feature": "ens_day2_precip_1h_max",
            "std_coef": 0.0591
          },
          {
            "feature": "icon_day2_precip_sum",
            "std_coef": 0.0531
          },
          {
            "feature": "gfs_day2_gust_max",
            "std_coef": 0.0475
          },
          {
            "feature": "gfs_day2_cape_max",
            "std_coef": 0.0465
          },
          {
            "feature": "gfs_day2_precip_sum",
            "std_coef": 0.0427
          },
          {
            "feature": "ens_day2_gust_max",
            "std_coef": 0.042
          },
          {
            "feature": "gust_x_soil_day2",
            "std_coef": 0.0246
          },
          {
            "feature": "cos_doy",
            "std_coef": 0.0147
          },
          {
            "feature": "era5_soil_0_7_lag2",
            "std_coef": 0.0129
          },
          {
            "feature": "era5_soil_7_28_lag2",
            "std_coef": -0.0112
          },
          {
            "feature": "era5_rain_7d_lag2",
            "std_coef": -0.0057
          },
          {
            "feature": "sin_doy",
            "std_coef": -0.0053
          },
          {
            "feature": "era5_rain_3d_lag2",
            "std_coef": 0.0026
          },
          {
            "feature": "gfs_day2_temp_max",
            "std_coef": -0.0023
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
      "neighborhoods_pt": "Paranapiacaba, Parque Andreense, Rio Grande",
      "neighborhoods_en": "Paranapiacaba, Parque Andreense, Rio Grande",
      "active_customers_2026": 35343,
      "full_years_observed_2018_2025": 8,
      "total_unplanned_events_2018_2026": 20384,
      "annual_chi_hours_2018_2025": 763970.0,
      "mean_annual_saidi_hours_2018_2025": 19.64,
      "recent_2024_2025_saidi_hours_per_cust": 32.59,
      "observed_2026_jan_oct_saidi_hours": 12.1,
      "median_restore_hours": 4.23,
      "p90_restore_hours": 22.34,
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
      "neighborhoods_pt": "Utinga, Santa Teresinha, Camilópolis, Bangú",
      "neighborhoods_en": "Utinga, Santa Teresinha, Camilópolis, Bangú",
      "active_customers_2026": 70170,
      "full_years_observed_2018_2025": 8,
      "total_unplanned_events_2018_2026": 20519,
      "annual_chi_hours_2018_2025": 834252.9,
      "mean_annual_saidi_hours_2018_2025": 12.47,
      "recent_2024_2025_saidi_hours_per_cust": 19.96,
      "observed_2026_jan_oct_saidi_hours": 6.08,
      "median_restore_hours": 4.17,
      "p90_restore_hours": 21.81,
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
      "neighborhoods_pt": "Vila Vitória, Vila Pires, Jardim Santo André",
      "neighborhoods_en": "Vila Vitória, Vila Pires, Jardim Santo André",
      "active_customers_2026": 104564,
      "full_years_observed_2018_2025": 8,
      "total_unplanned_events_2018_2026": 40672,
      "annual_chi_hours_2018_2025": 988895.9,
      "mean_annual_saidi_hours_2018_2025": 9.63,
      "recent_2024_2025_saidi_hours_per_cust": 18.29,
      "observed_2026_jan_oct_saidi_hours": 4.81,
      "median_restore_hours": 4.35,
      "p90_restore_hours": 22.06,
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
      "neighborhoods_pt": "Jardim Silvestre, Vila Linda, Vila Luzita",
      "neighborhoods_en": "Jardim Silvestre, Vila Linda, Vila Luzita",
      "active_customers_2026": 52628,
      "full_years_observed_2018_2025": 8,
      "total_unplanned_events_2018_2026": 13654,
      "annual_chi_hours_2018_2025": 559936.3,
      "mean_annual_saidi_hours_2018_2025": 11.12,
      "recent_2024_2025_saidi_hours_per_cust": 17.64,
      "observed_2026_jan_oct_saidi_hours": 2.63,
      "median_restore_hours": 3.76,
      "p90_restore_hours": 21.51,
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
      "neighborhoods_pt": "Vila Sacadura Cabral e divisa Rudge Ramos",
      "neighborhoods_en": "Vila Sacadura Cabral & border",
      "active_customers_2026": 20631,
      "full_years_observed_2018_2025": 8,
      "total_unplanned_events_2018_2026": 7457,
      "annual_chi_hours_2018_2025": 191871.8,
      "mean_annual_saidi_hours_2018_2025": 10.65,
      "recent_2024_2025_saidi_hours_per_cust": 15.77,
      "observed_2026_jan_oct_saidi_hours": 1.88,
      "median_restore_hours": 4.12,
      "p90_restore_hours": 22.27,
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
      "neighborhoods_pt": "Centro, Casa Branca, Paraíso, Vila Assunção",
      "neighborhoods_en": "Centro, Casa Branca, Paraíso, Vila Assunção",
      "active_customers_2026": 54016,
      "full_years_observed_2018_2025": 8,
      "total_unplanned_events_2018_2026": 15539,
      "annual_chi_hours_2018_2025": 481665.4,
      "mean_annual_saidi_hours_2018_2025": 9.46,
      "recent_2024_2025_saidi_hours_per_cust": 15.64,
      "observed_2026_jan_oct_saidi_hours": 4.46,
      "median_restore_hours": 3.75,
      "p90_restore_hours": 20.33,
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
      "neighborhoods_pt": "Parque das Nações, Oratório, Pq. Novo Oratório",
      "neighborhoods_en": "Parque das Nações, Oratório, Pq. Novo Oratório",
      "active_customers_2026": 114598,
      "full_years_observed_2018_2025": 8,
      "total_unplanned_events_2018_2026": 42801,
      "annual_chi_hours_2018_2025": 1185866.7,
      "mean_annual_saidi_hours_2018_2025": 10.58,
      "recent_2024_2025_saidi_hours_per_cust": 14.86,
      "observed_2026_jan_oct_saidi_hours": 7.62,
      "median_restore_hours": 4.34,
      "p90_restore_hours": 21.03,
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
      "neighborhoods_pt": "Capuava, Parque Capuava, Cidade São Jorge",
      "neighborhoods_en": "Capuava, Parque Capuava, Cidade São Jorge",
      "active_customers_2026": 46202,
      "full_years_observed_2018_2025": 8,
      "total_unplanned_events_2018_2026": 16660,
      "annual_chi_hours_2018_2025": 371383.1,
      "mean_annual_saidi_hours_2018_2025": 8.07,
      "recent_2024_2025_saidi_hours_per_cust": 13.33,
      "observed_2026_jan_oct_saidi_hours": 4.87,
      "median_restore_hours": 4.16,
      "p90_restore_hours": 21.26,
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
      "neighborhoods_pt": "Campestre, Bairro Jardim, Figueiras",
      "neighborhoods_en": "Campestre, Bairro Jardim, Figueiras",
      "active_customers_2026": 45634,
      "full_years_observed_2018_2025": 8,
      "total_unplanned_events_2018_2026": 12619,
      "annual_chi_hours_2018_2025": 355000.7,
      "mean_annual_saidi_hours_2018_2025": 8.06,
      "recent_2024_2025_saidi_hours_per_cust": 12.2,
      "observed_2026_jan_oct_saidi_hours": 4.58,
      "median_restore_hours": 3.93,
      "p90_restore_hours": 20.85,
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
      "neighborhoods_pt": "Sertãozinho e divisa com Mauá",
      "neighborhoods_en": "Sertãozinho & Mauá border",
      "active_customers_2026": 18963,
      "full_years_observed_2018_2025": 6,
      "total_unplanned_events_2018_2026": 6732,
      "annual_chi_hours_2018_2025": 146596.3,
      "mean_annual_saidi_hours_2018_2025": 7.8,
      "recent_2024_2025_saidi_hours_per_cust": 9.95,
      "observed_2026_jan_oct_saidi_hours": 5.19,
      "median_restore_hours": 4.4,
      "p90_restore_hours": 22.39,
      "weather_tree_chi_share_pct": 48.8,
      "equipment_chi_share_pct": 30.8,
      "vulnerability_rank": 10
    }
  ],
  "enel_live_snapshot": {
    "status": "ok",
    "source_url": "https://www.enel.com.br/content/enel-br/pt-saopaulo/megamenu/Informativos/mapa-falta-de-luz.html",
    "updated_brt": "27/12/2026 18:00:31",
    "ibge_muni": 3547809,
    "municipality": "Santo André",
    "active_customers": 369650,
    "customers_without_power": 110,
    "pct_without_power": "0,02"
  },
  "forecast_snapshot": {
    "issued_brt": "27/12/2026 18:31",
    "d1": {
      "date": "2026-12-28",
      "ensGust": 34.9,
      "rainSum": 2.8,
      "rain7": 30.6,
      "raw": 0.6909,
      "prob": 0.0141,
      "tier": "low"
    },
    "d2": {
      "date": "2026-12-29",
      "ensGust": 36.4,
      "rainSum": 7.2,
      "rain7": 30.6,
      "raw": 0.9946,
      "prob": 0.0283,
      "tier": "low"
    }
  },
  "enel_sp_2026_emergencies": [
    {
      "event_code": "ISE 01 - 01/2026 - SP",
      "start_ts": "2026-01-07 12:00:00",
      "end_ts": "2026-01-09 18:00:00",
      "chi_limit_enel_sp": 682535.68,
      "chi_total_enel_sp": 769050.61,
      "contingency_activated": "Sim",
      "origin": "Evento oriundo de ultrapassagem do CHI Limite"
    },
    {
      "event_code": "ISE 02 - 01/2026 - SP",
      "start_ts": "2026-01-12 18:00:00",
      "end_ts": "2026-01-20 20:00:00",
      "chi_limit_enel_sp": 682535.68,
      "chi_total_enel_sp": 2989344.86,
      "contingency_activated": "Sim",
      "origin": "Evento oriundo de ultrapassagem do CHI Limite"
    },
    {
      "event_code": "ISE 03 - 02/2026 - SP",
      "start_ts": "2026-02-01 04:00:00",
      "end_ts": "2026-02-04 20:00:00",
      "chi_limit_enel_sp": 682535.68,
      "chi_total_enel_sp": 1055165.29,
      "contingency_activated": "Sim",
      "origin": "Evento oriundo de ultrapassagem do CHI Limite"
    },
    {
      "event_code": "ISE 04 - 03/2026 - SP",
      "start_ts": "2026-03-06 04:00:00",
      "end_ts": "2026-03-09 23:00:00",
      "chi_limit_enel_sp": 682535.68,
      "chi_total_enel_sp": 1143365.97,
      "contingency_activated": "Sim",
      "origin": "Evento oriundo de ultrapassagem do CHI Limite"
    },
    {
      "event_code": "ISE 05 - 08/2026 - SP",
      "start_ts": "2026-08-30 06:00:00",
      "end_ts": "2026-09-08 23:00:00",
      "chi_limit_enel_sp": 682535.68,
      "chi_total_enel_sp": 2103403.71,
      "contingency_activated": "Sim",
      "origin": "Evento oriundo de ultrapassagem do CHI Limite"
    },
    {
      "event_code": "ISE 06 - 09/2026 - SP",
      "start_ts": "2026-09-10 03:00:00",
      "end_ts": "2026-09-15 22:00:00",
      "chi_limit_enel_sp": 682535.68,
      "chi_total_enel_sp": 1485736.46,
      "contingency_activated": "NÃ£o",
      "origin": "Evento oriundo de ultrapassagem do CHI Limite"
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
        "dedup_rows": 17092,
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
        "dedup_rows": 15650,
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
        "dedup_rows": 28812,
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
        "dedup_rows": 33245,
        "dedup_ratio": 2.0,
        "negative_duration_rows_clamped": 0,
        "expurgo_extreme_rows_retained": 4286,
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
      "start": "2017-01-01",
      "end": "2026-12-22",
      "days": 3643
    }
  }
};
