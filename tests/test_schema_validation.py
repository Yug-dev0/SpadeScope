"""Unit tests for request schema whitespace normalization and page range formatting."""
from __future__ import annotations

from backend.api.schemas import AskQuestionRequest, ScenarioRequest
from backend.qa.reliability import format_page_selection, parse_page_selection


def test_ask_question_request_strips_whitespace():
    req = AskQuestionRequest(policy_id="  pol_123  ", question="  Is cataract covered?  ")
    assert req.policy_id == "pol_123"
    assert req.question == "Is cataract covered?"


def test_scenario_request_strips_whitespace():
    req = ScenarioRequest(policy_id="  pol_abc ", ailment="  Type 2 Diabetes  ")
    assert req.policy_id == "pol_abc"
    assert req.ailment == "Type 2 Diabetes"


def test_format_page_selection_roundtrip():
    formatted = format_page_selection((1, 2, 3, 7, 9, 10))
    assert formatted == "1-3, 7, 9-10"
    assert parse_page_selection(formatted) == (1, 2, 3, 7, 9, 10)
    assert format_page_selection(()) == ""
