# ADR-006: Deployment Architecture — Single-Node Containers vs. Kubernetes

- **ID:** `ADR-006`
- **Status:** `Accepted`
- **Date:** `2026-12-03`
- **Domains Affected:** `09-devops`, `10-production-engineering`, `06-software-architecture`

---

## 1. Conflict / Problem Context

Cloud-native tutorials frequently default to multi-cluster Kubernetes (`EKS`/`GKE`, Helm, service meshes) even for single-team monoliths, multiplying failure modes and operational overhead for learners and small teams.

---

## 2. Options Considered

| Option | Strengths | Weaknesses / Failure Modes |
| :--- | :--- | :--- |
| **Docker Containers + Reverse Proxy (`Nginx`) / Managed PaaS** | Reproducible environments, simple TLS termination, fast CI/CD, easy production debugging | Manual vertical/horizontal node scaling limits at multi-dozen service scale |
| **Kubernetes Cluster** | Declarative scheduling, rolling updates, self-healing across dozens of nodes/services | Steep control-plane, networking, RBAC, and YAML complexity; dangerous without dedicated ops discipline |

---

## 3. Decision & Rationale

1. **Default deployment model:** Package applications in minimal, non-root multi-stage **Docker** containers behind **Nginx** (or managed PaaS/edge proxy) with automated CI/CD health checks, structured logs, and automated DB backups.
2. **Adopt Kubernetes only when justified:** Multiple independently deployed services/teams, custom scheduling/GPU workloads, or strict multi-zone failover requirements exceeding single-runtime managed orchestration.
3. **Architects must still learn Kubernetes concepts** (pods, readiness probes, resource limits, rolling deployments, network policies) as core infrastructure literacy without forcing K8s onto every starter project.

---

## 4. Consequences & Verification Criteria

- **Positive:** Keeps Domain 09/10 hands-on labs reliable, fast to debug, and grounded in Linux/HTTP/TLS fundamentals.
- **Trade-offs:** High-scale multi-region failover exercises transition into conceptual/simulated SRE labs unless cloud clusters are provisioned.
- **Evidence / Sources:** `skills-for-antigravity` (`docker-specialist`, `infra-architect`, `kubernetes-deployment`); Cloudflare network/origin architecture; Google SRE operational simplicity principles.
