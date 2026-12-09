# Match evidence to the claimed contract

**Apply when:** selecting test boundaries, substitutes, or evidence for an Effect-specific guarantee.

Distinguish what Effect already guarantees from what the application configures or owns. Observe the consequence of that choice, not the library mechanism in isolation.

**Example:** Effect's finalizer semantics are not a reason for a new test. If the application promises to release a subscription when its session ends, exercise the production lifetime wiring and observe release at the subscription boundary. That does not establish that a remote write was canceled.
