export interface KubernetesResource {
  id: string
  name: string
  shortName?: string
  category: string
  icon: string
  description: string
  detailedDescription: string
  useCases: string[]
  yamlExample: string
  docsUrl: string
}

export const categories = [
  "All",
  "Workloads",
  "Networking",
  "Storage",
  "Configuration",
  "Security",
  "Cluster",
] as const

export type Category = (typeof categories)[number]

export const kubernetesResources: KubernetesResource[] = [
  {
    id: "pod",
    name: "Pod",
    category: "Workloads",
    icon: "🔲",
    description: "The smallest deployable unit in Kubernetes",
    detailedDescription:
      "A Pod is the smallest and simplest unit in the Kubernetes object model. It represents a single instance of a running process in your cluster. Pods contain one or more containers, storage resources, a unique network IP, and options that govern how the container(s) should run.",
    useCases: [
      "Running a single container application",
      "Running multiple tightly coupled containers (sidecar pattern)",
      "Batch processing jobs",
      "Development and testing",
    ],
    yamlExample: `apiVersion: v1
kind: Pod
metadata:
  name: my-pod
  labels:
    app: my-app
spec:
  containers:
  - name: my-container
    image: nginx:latest
    ports:
    - containerPort: 80`,
    docsUrl: "https://kubernetes.io/docs/concepts/workloads/pods/",
  },
  {
    id: "deployment",
    name: "Deployment",
    category: "Workloads",
    icon: "📦",
    description: "Manages ReplicaSets and provides declarative updates",
    detailedDescription:
      "A Deployment provides declarative updates for Pods and ReplicaSets. You describe a desired state in a Deployment, and the Deployment Controller changes the actual state to the desired state at a controlled rate. Deployments are perfect for stateless applications.",
    useCases: [
      "Rolling updates with zero downtime",
      "Scaling applications horizontally",
      "Rollback to previous versions",
      "Blue/green deployments",
    ],
    yamlExample: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-deployment
spec:
  replicas: 3
  selector:
    matchLabels:
      app: my-app
  template:
    metadata:
      labels:
        app: my-app
    spec:
      containers:
      - name: my-container
        image: nginx:latest
        ports:
        - containerPort: 80`,
    docsUrl: "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/",
  },
  {
    id: "service",
    name: "Service",
    shortName: "svc",
    category: "Networking",
    icon: "🔗",
    description: "Exposes Pods as a network service",
    detailedDescription:
      "A Service is an abstraction which defines a logical set of Pods and a policy by which to access them. Services enable loose coupling between dependent Pods. The set of Pods targeted by a Service is usually determined by a selector.",
    useCases: [
      "Load balancing traffic across Pods",
      "Service discovery within cluster",
      "Exposing applications internally or externally",
      "Connecting microservices",
    ],
    yamlExample: `apiVersion: v1
kind: Service
metadata:
  name: my-service
spec:
  selector:
    app: my-app
  ports:
  - protocol: TCP
    port: 80
    targetPort: 80
  type: ClusterIP`,
    docsUrl: "https://kubernetes.io/docs/concepts/services-networking/service/",
  },
  {
    id: "ingress",
    name: "Ingress",
    shortName: "ing",
    category: "Networking",
    icon: "🌐",
    description: "HTTP/HTTPS routing to services",
    detailedDescription:
      "Ingress exposes HTTP and HTTPS routes from outside the cluster to services within the cluster. Traffic routing is controlled by rules defined on the Ingress resource. An Ingress may be configured to give Services externally-reachable URLs, load balance traffic, terminate SSL/TLS, and offer name-based virtual hosting.",
    useCases: [
      "SSL/TLS termination",
      "Name-based virtual hosting",
      "Path-based routing",
      "Load balancing external traffic",
    ],
    yamlExample: `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: my-ingress
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /
spec:
  rules:
  - host: myapp.example.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: my-service
            port:
              number: 80`,
    docsUrl: "https://kubernetes.io/docs/concepts/services-networking/ingress/",
  },
  {
    id: "configmap",
    name: "ConfigMap",
    shortName: "cm",
    category: "Configuration",
    icon: "⚙️",
    description: "Store non-confidential configuration data",
    detailedDescription:
      "A ConfigMap is an API object used to store non-confidential data in key-value pairs. Pods can consume ConfigMaps as environment variables, command-line arguments, or as configuration files in a volume. ConfigMaps allow you to decouple configuration from container images.",
    useCases: [
      "Application configuration files",
      "Environment-specific settings",
      "Feature flags",
      "Database connection strings (non-sensitive)",
    ],
    yamlExample: `apiVersion: v1
kind: ConfigMap
metadata:
  name: my-config
data:
  DATABASE_HOST: "localhost"
  DATABASE_PORT: "5432"
  config.json: |
    {
      "key": "value",
      "debug": true
    }`,
    docsUrl: "https://kubernetes.io/docs/concepts/configuration/configmap/",
  },
  {
    id: "secret",
    name: "Secret",
    category: "Configuration",
    icon: "🔐",
    description: "Store sensitive information securely",
    detailedDescription:
      "Secrets are similar to ConfigMaps but are specifically intended to hold confidential data such as passwords, OAuth tokens, and SSH keys. Using Secrets allows you to manage sensitive information without exposing it in your Pod specification or container images.",
    useCases: [
      "Database credentials",
      "API keys and tokens",
      "TLS certificates",
      "SSH keys",
    ],
    yamlExample: `apiVersion: v1
kind: Secret
metadata:
  name: my-secret
type: Opaque
data:
  username: YWRtaW4=
  password: cGFzc3dvcmQxMjM=`,
    docsUrl: "https://kubernetes.io/docs/concepts/configuration/secret/",
  },
  {
    id: "persistentvolume",
    name: "PersistentVolume",
    shortName: "pv",
    category: "Storage",
    icon: "💾",
    description: "Cluster-level storage resource",
    detailedDescription:
      "A PersistentVolume (PV) is a piece of storage in the cluster that has been provisioned by an administrator or dynamically provisioned using Storage Classes. It is a resource in the cluster just like a node is a cluster resource. PVs have a lifecycle independent of any individual Pod that uses the PV.",
    useCases: [
      "Database storage",
      "Shared file systems",
      "Stateful application data",
      "Backup and restore operations",
    ],
    yamlExample: `apiVersion: v1
kind: PersistentVolume
metadata:
  name: my-pv
spec:
  capacity:
    storage: 10Gi
  accessModes:
    - ReadWriteOnce
  persistentVolumeReclaimPolicy: Retain
  storageClassName: standard
  hostPath:
    path: /data/pv`,
    docsUrl: "https://kubernetes.io/docs/concepts/storage/persistent-volumes/",
  },
  {
    id: "persistentvolumeclaim",
    name: "PersistentVolumeClaim",
    shortName: "pvc",
    category: "Storage",
    icon: "📁",
    description: "Request for storage by a user",
    detailedDescription:
      "A PersistentVolumeClaim (PVC) is a request for storage by a user. It is similar to a Pod. Pods consume node resources and PVCs consume PV resources. Pods can request specific levels of resources (CPU and Memory). Claims can request specific size and access modes.",
    useCases: [
      "Requesting storage for stateful apps",
      "Dynamic volume provisioning",
      "Portable storage across environments",
      "Application data persistence",
    ],
    yamlExample: `apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: my-pvc
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 5Gi
  storageClassName: standard`,
    docsUrl: "https://kubernetes.io/docs/concepts/storage/persistent-volumes/#persistentvolumeclaims",
  },
  {
    id: "statefulset",
    name: "StatefulSet",
    shortName: "sts",
    category: "Workloads",
    icon: "📊",
    description: "Manages stateful applications",
    detailedDescription:
      "StatefulSet is the workload API object used to manage stateful applications. It manages the deployment and scaling of a set of Pods, and provides guarantees about the ordering and uniqueness of these Pods. Unlike a Deployment, a StatefulSet maintains a sticky identity for each of their Pods.",
    useCases: [
      "Databases (MySQL, PostgreSQL, MongoDB)",
      "Message queues (Kafka, RabbitMQ)",
      "Distributed caches (Redis cluster)",
      "Applications requiring stable network identities",
    ],
    yamlExample: `apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: my-statefulset
spec:
  serviceName: "my-service"
  replicas: 3
  selector:
    matchLabels:
      app: my-app
  template:
    metadata:
      labels:
        app: my-app
    spec:
      containers:
      - name: my-container
        image: mysql:8.0
        ports:
        - containerPort: 3306`,
    docsUrl: "https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/",
  },
  {
    id: "daemonset",
    name: "DaemonSet",
    shortName: "ds",
    category: "Workloads",
    icon: "🔄",
    description: "Runs a Pod on every node",
    detailedDescription:
      "A DaemonSet ensures that all (or some) nodes run a copy of a Pod. As nodes are added to the cluster, Pods are added to them. As nodes are removed from the cluster, those Pods are garbage collected. Deleting a DaemonSet will clean up the Pods it created.",
    useCases: [
      "Log collection (Fluentd, Filebeat)",
      "Node monitoring (Prometheus Node Exporter)",
      "Cluster storage daemons",
      "Network plugins (CNI)",
    ],
    yamlExample: `apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: my-daemonset
spec:
  selector:
    matchLabels:
      name: my-daemon
  template:
    metadata:
      labels:
        name: my-daemon
    spec:
      containers:
      - name: fluentd
        image: fluentd:latest`,
    docsUrl: "https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/",
  },
  {
    id: "job",
    name: "Job",
    category: "Workloads",
    icon: "⏱️",
    description: "Runs Pods to completion",
    detailedDescription:
      "A Job creates one or more Pods and will continue to retry execution of the Pods until a specified number of them successfully terminate. As pods successfully complete, the Job tracks the successful completions. When a specified number of successful completions is reached, the task is complete.",
    useCases: [
      "Database migrations",
      "Batch processing",
      "One-time scripts",
      "Data import/export tasks",
    ],
    yamlExample: `apiVersion: batch/v1
kind: Job
metadata:
  name: my-job
spec:
  template:
    spec:
      containers:
      - name: my-job
        image: busybox
        command: ["echo", "Hello World"]
      restartPolicy: Never
  backoffLimit: 4`,
    docsUrl: "https://kubernetes.io/docs/concepts/workloads/controllers/job/",
  },
  {
    id: "cronjob",
    name: "CronJob",
    shortName: "cj",
    category: "Workloads",
    icon: "🕐",
    description: "Scheduled Jobs",
    detailedDescription:
      "A CronJob creates Jobs on a repeating schedule. CronJobs are useful for creating periodic and recurring tasks, like running backups or sending emails. CronJobs can also schedule individual tasks for a specific time, such as scheduling a Job for when your cluster is likely to be idle.",
    useCases: [
      "Scheduled backups",
      "Periodic data cleanup",
      "Report generation",
      "Scheduled notifications",
    ],
    yamlExample: `apiVersion: batch/v1
kind: CronJob
metadata:
  name: my-cronjob
spec:
  schedule: "0 2 * * *"
  jobTemplate:
    spec:
      template:
        spec:
          containers:
          - name: backup
            image: busybox
            command: ["sh", "-c", "echo Running backup"]
          restartPolicy: OnFailure`,
    docsUrl: "https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/",
  },
  {
    id: "namespace",
    name: "Namespace",
    shortName: "ns",
    category: "Cluster",
    icon: "📂",
    description: "Virtual clusters within a cluster",
    detailedDescription:
      "Namespaces provide a mechanism for isolating groups of resources within a single cluster. Names of resources need to be unique within a namespace, but not across namespaces. Namespace-based scoping is applicable only for namespaced objects and not for cluster-wide objects.",
    useCases: [
      "Multi-tenant environments",
      "Environment separation (dev, staging, prod)",
      "Team/project isolation",
      "Resource quota management",
    ],
    yamlExample: `apiVersion: v1
kind: Namespace
metadata:
  name: my-namespace
  labels:
    environment: development
    team: backend`,
    docsUrl: "https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/",
  },
  {
    id: "serviceaccount",
    name: "ServiceAccount",
    shortName: "sa",
    category: "Security",
    icon: "👤",
    description: "Identity for processes running in Pods",
    detailedDescription:
      "A ServiceAccount provides an identity for processes that run in a Pod. When you access the cluster, you are authenticated by the apiserver as a particular User Account. Processes in containers inside pods can also contact the apiserver using a ServiceAccount.",
    useCases: [
      "Pod-level authentication",
      "RBAC configuration",
      "External service authentication",
      "CI/CD pipeline access",
    ],
    yamlExample: `apiVersion: v1
kind: ServiceAccount
metadata:
  name: my-service-account
  namespace: default
automountServiceAccountToken: true`,
    docsUrl: "https://kubernetes.io/docs/concepts/security/service-accounts/",
  },
  {
    id: "role",
    name: "Role",
    category: "Security",
    icon: "🎭",
    description: "Namespace-scoped permissions",
    detailedDescription:
      "A Role contains rules that represent a set of permissions. Permissions are purely additive (there are no deny rules). A Role always sets permissions within a particular namespace; when you create a Role, you have to specify the namespace it belongs in.",
    useCases: [
      "Namespace-level access control",
      "Developer permissions",
      "Read-only access to resources",
      "Application-specific permissions",
    ],
    yamlExample: `apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  namespace: default
  name: pod-reader
rules:
- apiGroups: [""]
  resources: ["pods"]
  verbs: ["get", "watch", "list"]`,
    docsUrl: "https://kubernetes.io/docs/reference/access-authn-authz/rbac/#role-and-clusterrole",
  },
  {
    id: "clusterrole",
    name: "ClusterRole",
    category: "Security",
    icon: "🎪",
    description: "Cluster-wide permissions",
    detailedDescription:
      "A ClusterRole is a non-namespaced resource. ClusterRoles have several uses including granting access to cluster-scoped resources, non-resource endpoints, and namespaced resources across all namespaces.",
    useCases: [
      "Cluster-wide admin access",
      "Cross-namespace permissions",
      "Node management",
      "Custom resource access",
    ],
    yamlExample: `apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRole
metadata:
  name: secret-reader
rules:
- apiGroups: [""]
  resources: ["secrets"]
  verbs: ["get", "watch", "list"]`,
    docsUrl: "https://kubernetes.io/docs/reference/access-authn-authz/rbac/#role-and-clusterrole",
  },
  {
    id: "networkpolicy",
    name: "NetworkPolicy",
    shortName: "netpol",
    category: "Networking",
    icon: "🛡️",
    description: "Network access rules for Pods",
    detailedDescription:
      "NetworkPolicies are an application-centric construct which allow you to specify how a pod is allowed to communicate with various network entities. The entities that a Pod can communicate with are identified through a combination of selectors, IP blocks, and port specifications.",
    useCases: [
      "Pod-to-pod traffic control",
      "Namespace isolation",
      "Zero-trust networking",
      "Compliance requirements",
    ],
    yamlExample: `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-nginx
spec:
  podSelector:
    matchLabels:
      app: nginx
  policyTypes:
  - Ingress
  ingress:
  - from:
    - podSelector:
        matchLabels:
          app: frontend
    ports:
    - protocol: TCP
      port: 80`,
    docsUrl: "https://kubernetes.io/docs/concepts/services-networking/network-policies/",
  },
  {
    id: "horizontalpodautoscaler",
    name: "HorizontalPodAutoscaler",
    shortName: "hpa",
    category: "Cluster",
    icon: "📈",
    description: "Auto-scales Pods based on metrics",
    detailedDescription:
      "The Horizontal Pod Autoscaler automatically scales the number of Pods in a replication controller, deployment, replica set, or stateful set based on observed CPU utilization or other custom metrics. It does not apply to objects that cannot be scaled, e.g., DaemonSets.",
    useCases: [
      "Traffic-based scaling",
      "CPU/Memory-based scaling",
      "Custom metrics scaling",
      "Cost optimization",
    ],
    yamlExample: `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: my-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: my-deployment
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 80`,
    docsUrl: "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/",
  },
  {
    id: "replicaset",
    name: "ReplicaSet",
    shortName: "rs",
    category: "Workloads",
    icon: "🔢",
    description: "Maintains a stable set of replica Pods",
    detailedDescription:
      "A ReplicaSet's purpose is to maintain a stable set of replica Pods running at any given time. As such, it is often used to guarantee the availability of a specified number of identical Pods. However, Deployments are the recommended way to manage ReplicaSets.",
    useCases: [
      "High availability",
      "Load distribution",
      "Pod replication",
      "Usually managed by Deployments",
    ],
    yamlExample: `apiVersion: apps/v1
kind: ReplicaSet
metadata:
  name: my-replicaset
spec:
  replicas: 3
  selector:
    matchLabels:
      app: my-app
  template:
    metadata:
      labels:
        app: my-app
    spec:
      containers:
      - name: my-container
        image: nginx:latest`,
    docsUrl: "https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/",
  },
  {
    id: "node",
    name: "Node",
    category: "Cluster",
    icon: "🖥️",
    description: "Worker machine in the cluster",
    detailedDescription:
      "A Node is a worker machine in Kubernetes, previously known as a minion. A Node may be a VM or physical machine, depending on the cluster. Each Node contains the services necessary to run Pods and is managed by the control plane. The services on a node include the container runtime, kubelet and kube-proxy.",
    useCases: [
      "Running workloads",
      "Resource allocation",
      "Node affinity/anti-affinity",
      "Taints and tolerations",
    ],
    yamlExample: `# Nodes are typically not created via YAML
# but you can label them:
kubectl label nodes my-node disktype=ssd

# Or taint them:
kubectl taint nodes my-node key=value:NoSchedule`,
    docsUrl: "https://kubernetes.io/docs/concepts/architecture/nodes/",
  },
  {
    id: "rolebinding",
    name: "RoleBinding",
    category: "Security",
    icon: "🔗",
    description: "Grants Role permissions to users in a namespace",
    detailedDescription:
      "A RoleBinding grants the permissions defined in a Role to a user or set of users within a specific namespace. It holds a list of subjects (users, groups, or service accounts), and a reference to the Role being granted.",
    useCases: [
      "Binding roles to service accounts",
      "Granting developer access to namespaces",
      "Team-based access control",
      "Application-specific permissions",
    ],
    yamlExample: `apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: read-pods
  namespace: default
subjects:
- kind: User
  name: jane
  apiGroup: rbac.authorization.k8s.io
roleRef:
  kind: Role
  name: pod-reader
  apiGroup: rbac.authorization.k8s.io`,
    docsUrl: "https://kubernetes.io/docs/reference/access-authn-authz/rbac/#rolebinding-and-clusterrolebinding",
  },
  {
    id: "clusterrolebinding",
    name: "ClusterRoleBinding",
    category: "Security",
    icon: "🔐",
    description: "Grants ClusterRole permissions cluster-wide",
    detailedDescription:
      "A ClusterRoleBinding grants the permissions defined in a ClusterRole to a user or set of users cluster-wide. It references a ClusterRole and binds it to subjects across all namespaces.",
    useCases: [
      "Cluster admin access",
      "Global monitoring permissions",
      "Cross-namespace service accounts",
      "Platform team access",
    ],
    yamlExample: `apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRoleBinding
metadata:
  name: read-secrets-global
subjects:
- kind: Group
  name: manager
  apiGroup: rbac.authorization.k8s.io
roleRef:
  kind: ClusterRole
  name: secret-reader
  apiGroup: rbac.authorization.k8s.io`,
    docsUrl: "https://kubernetes.io/docs/reference/access-authn-authz/rbac/#rolebinding-and-clusterrolebinding",
  },
  {
    id: "storageclass",
    name: "StorageClass",
    shortName: "sc",
    category: "Storage",
    icon: "🗄️",
    description: "Defines storage provisioning classes",
    detailedDescription:
      "A StorageClass provides a way for administrators to describe the classes of storage they offer. Different classes might map to quality-of-service levels, backup policies, or arbitrary policies determined by cluster administrators.",
    useCases: [
      "Dynamic volume provisioning",
      "SSD vs HDD storage tiers",
      "Cloud provider storage integration",
      "Storage performance classes",
    ],
    yamlExample: `apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: fast-storage
provisioner: kubernetes.io/aws-ebs
parameters:
  type: gp3
  iopsPerGB: "10"
reclaimPolicy: Delete
allowVolumeExpansion: true
volumeBindingMode: WaitForFirstConsumer`,
    docsUrl: "https://kubernetes.io/docs/concepts/storage/storage-classes/",
  },
  {
    id: "ingressclass",
    name: "IngressClass",
    category: "Networking",
    icon: "🚦",
    description: "Defines Ingress controller classes",
    detailedDescription:
      "IngressClass resources are used to configure different Ingress controllers in a cluster. They allow you to specify which controller should handle a particular Ingress resource and can include additional configuration parameters.",
    useCases: [
      "Multiple ingress controllers",
      "Controller-specific configuration",
      "Default ingress controller selection",
      "Traffic routing strategies",
    ],
    yamlExample: `apiVersion: networking.k8s.io/v1
kind: IngressClass
metadata:
  name: nginx
  annotations:
    ingressclass.kubernetes.io/is-default-class: "true"
spec:
  controller: k8s.io/ingress-nginx`,
    docsUrl: "https://kubernetes.io/docs/concepts/services-networking/ingress/#ingress-class",
  },
  {
    id: "endpoints",
    name: "Endpoints",
    shortName: "ep",
    category: "Networking",
    icon: "📍",
    description: "List of addresses for a Service",
    detailedDescription:
      "Endpoints track the IP addresses of the objects the service sends traffic to. When a Service selector matches a Pod, that Pod's IP address is added to the Endpoints. EndpointSlices are the newer, more scalable alternative.",
    useCases: [
      "External service integration",
      "Manual endpoint management",
      "Service debugging",
      "Load balancer backends",
    ],
    yamlExample: `apiVersion: v1
kind: Endpoints
metadata:
  name: my-external-service
subsets:
  - addresses:
      - ip: 192.168.1.100
      - ip: 192.168.1.101
    ports:
      - port: 8080
        protocol: TCP`,
    docsUrl: "https://kubernetes.io/docs/concepts/services-networking/service/#services-without-selectors",
  },
  {
    id: "endpointslice",
    name: "EndpointSlice",
    category: "Networking",
    icon: "🔀",
    description: "Scalable endpoint tracking for Services",
    detailedDescription:
      "EndpointSlices provide a simple way to track network endpoints within a Kubernetes cluster. They offer a more scalable and extensible alternative to Endpoints, supporting larger numbers of backend pods efficiently.",
    useCases: [
      "Large-scale services",
      "Topology-aware routing",
      "Dual-stack networking",
      "Service mesh integration",
    ],
    yamlExample: `apiVersion: discovery.k8s.io/v1
kind: EndpointSlice
metadata:
  name: my-service-abc123
  labels:
    kubernetes.io/service-name: my-service
addressType: IPv4
ports:
  - name: http
    protocol: TCP
    port: 80
endpoints:
  - addresses:
      - "10.1.2.3"
    conditions:
      ready: true`,
    docsUrl: "https://kubernetes.io/docs/concepts/services-networking/endpoint-slices/",
  },
  {
    id: "resourcequota",
    name: "ResourceQuota",
    shortName: "quota",
    category: "Cluster",
    icon: "📊",
    description: "Resource usage limits per namespace",
    detailedDescription:
      "A ResourceQuota provides constraints that limit aggregate resource consumption per namespace. It can limit the quantity of objects that can be created as well as the total amount of compute resources that can be consumed.",
    useCases: [
      "Multi-tenant resource limits",
      "Cost control",
      "Preventing resource exhaustion",
      "Fair resource allocation",
    ],
    yamlExample: `apiVersion: v1
kind: ResourceQuota
metadata:
  name: compute-quota
  namespace: development
spec:
  hard:
    requests.cpu: "4"
    requests.memory: 8Gi
    limits.cpu: "8"
    limits.memory: 16Gi
    pods: "20"`,
    docsUrl: "https://kubernetes.io/docs/concepts/policy/resource-quotas/",
  },
  {
    id: "limitrange",
    name: "LimitRange",
    shortName: "limits",
    category: "Cluster",
    icon: "🎚️",
    description: "Default resource limits for containers",
    detailedDescription:
      "A LimitRange policy constrains the resource allocations (limits and requests) that you can specify for each applicable object kind (such as Pod or PersistentVolumeClaim) in a namespace.",
    useCases: [
      "Default container limits",
      "Minimum resource requirements",
      "Maximum resource caps",
      "Storage request limits",
    ],
    yamlExample: `apiVersion: v1
kind: LimitRange
metadata:
  name: cpu-memory-limits
  namespace: default
spec:
  limits:
  - default:
      cpu: "500m"
      memory: "512Mi"
    defaultRequest:
      cpu: "100m"
      memory: "128Mi"
    type: Container`,
    docsUrl: "https://kubernetes.io/docs/concepts/policy/limit-range/",
  },
  {
    id: "poddisruptionbudget",
    name: "PodDisruptionBudget",
    shortName: "pdb",
    category: "Cluster",
    icon: "🛡️",
    description: "Limits voluntary disruptions to Pods",
    detailedDescription:
      "A PodDisruptionBudget (PDB) limits the number of Pods of a replicated application that are down simultaneously from voluntary disruptions. This ensures high availability during maintenance operations like node drains or cluster upgrades.",
    useCases: [
      "High availability during maintenance",
      "Cluster upgrades",
      "Node draining",
      "Zero-downtime deployments",
    ],
    yamlExample: `apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: my-pdb
spec:
  minAvailable: 2
  selector:
    matchLabels:
      app: my-app`,
    docsUrl: "https://kubernetes.io/docs/concepts/workloads/pods/disruptions/",
  },
  {
    id: "priorityclass",
    name: "PriorityClass",
    shortName: "pc",
    category: "Cluster",
    icon: "⬆️",
    description: "Pod scheduling priority",
    detailedDescription:
      "A PriorityClass is a non-namespaced object that defines a mapping from a priority class name to the integer value of the priority. Higher values indicate higher priority. Pods with higher priority can preempt lower priority pods.",
    useCases: [
      "Critical system workloads",
      "Batch job prioritization",
      "Preemption policies",
      "Resource scheduling optimization",
    ],
    yamlExample: `apiVersion: scheduling.k8s.io/v1
kind: PriorityClass
metadata:
  name: high-priority
value: 1000000
globalDefault: false
description: "High priority for critical workloads"
preemptionPolicy: PreemptLowerPriority`,
    docsUrl: "https://kubernetes.io/docs/concepts/scheduling-eviction/pod-priority-preemption/",
  },
  {
    id: "verticalpodautoscaler",
    name: "VerticalPodAutoscaler",
    shortName: "vpa",
    category: "Cluster",
    icon: "📏",
    description: "Auto-adjusts Pod resource requests",
    detailedDescription:
      "Vertical Pod Autoscaler (VPA) frees users from the necessity of setting up-to-date resource limits and requests for the containers in their pods. It can automatically adjust CPU and memory requests based on usage patterns.",
    useCases: [
      "Right-sizing containers",
      "Resource optimization",
      "Cost reduction",
      "Performance tuning",
    ],
    yamlExample: `apiVersion: autoscaling.k8s.io/v1
kind: VerticalPodAutoscaler
metadata:
  name: my-vpa
spec:
  targetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: my-deployment
  updatePolicy:
    updateMode: "Auto"
  resourcePolicy:
    containerPolicies:
    - containerName: "*"
      minAllowed:
        cpu: 100m
        memory: 50Mi`,
    docsUrl: "https://kubernetes.io/docs/concepts/workloads/autoscaling/#vertical-pod-autoscaler",
  },
  {
    id: "podsecuritypolicy",
    name: "PodSecurityAdmission",
    shortName: "psa",
    category: "Security",
    icon: "🔒",
    description: "Enforces Pod security standards",
    detailedDescription:
      "Pod Security Admission is a built-in admission controller that enforces Pod Security Standards. It can operate in three modes: enforce, audit, and warn, applying restrictions based on privileged, baseline, or restricted security profiles.",
    useCases: [
      "Enforcing security standards",
      "Preventing privileged containers",
      "Compliance requirements",
      "Namespace-level security",
    ],
    yamlExample: `apiVersion: v1
kind: Namespace
metadata:
  name: secure-namespace
  labels:
    pod-security.kubernetes.io/enforce: restricted
    pod-security.kubernetes.io/enforce-version: latest
    pod-security.kubernetes.io/audit: restricted
    pod-security.kubernetes.io/warn: restricted`,
    docsUrl: "https://kubernetes.io/docs/concepts/security/pod-security-admission/",
  },
  {
    id: "volumesnapshot",
    name: "VolumeSnapshot",
    shortName: "vs",
    category: "Storage",
    icon: "📸",
    description: "Point-in-time copy of a volume",
    detailedDescription:
      "A VolumeSnapshot represents a snapshot of a volume on a storage system. It creates a point-in-time copy of data that can be used for backup, recovery, or cloning purposes.",
    useCases: [
      "Data backup",
      "Disaster recovery",
      "Development cloning",
      "Pre-upgrade snapshots",
    ],
    yamlExample: `apiVersion: snapshot.storage.k8s.io/v1
kind: VolumeSnapshot
metadata:
  name: my-snapshot
spec:
  volumeSnapshotClassName: csi-snapclass
  source:
    persistentVolumeClaimName: my-pvc`,
    docsUrl: "https://kubernetes.io/docs/concepts/storage/volume-snapshots/",
  },
  {
    id: "volumesnapshotclass",
    name: "VolumeSnapshotClass",
    shortName: "vsc",
    category: "Storage",
    icon: "🗂️",
    description: "Defines snapshot provisioning classes",
    detailedDescription:
      "VolumeSnapshotClass provides a way to describe the classes of storage when provisioning a volume snapshot. Similar to StorageClass, it defines the provisioner and parameters for snapshot creation.",
    useCases: [
      "Snapshot policy definition",
      "Cloud provider integration",
      "Retention policies",
      "Snapshot performance tiers",
    ],
    yamlExample: `apiVersion: snapshot.storage.k8s.io/v1
kind: VolumeSnapshotClass
metadata:
  name: csi-snapclass
driver: ebs.csi.aws.com
deletionPolicy: Delete
parameters:
  tagSpecification: "Department=Engineering"`,
    docsUrl: "https://kubernetes.io/docs/concepts/storage/volume-snapshot-classes/",
  },
  {
    id: "csidriver",
    name: "CSIDriver",
    category: "Storage",
    icon: "🔌",
    description: "Container Storage Interface driver info",
    detailedDescription:
      "CSIDriver captures information about a Container Storage Interface (CSI) volume driver deployed in the cluster. It provides details about the driver's capabilities and requirements.",
    useCases: [
      "Storage driver registration",
      "Driver capability advertisement",
      "Volume mode configuration",
      "Topology awareness",
    ],
    yamlExample: `apiVersion: storage.k8s.io/v1
kind: CSIDriver
metadata:
  name: ebs.csi.aws.com
spec:
  attachRequired: true
  podInfoOnMount: false
  volumeLifecycleModes:
    - Persistent`,
    docsUrl: "https://kubernetes.io/docs/concepts/storage/volumes/#csi",
  },
  {
    id: "lease",
    name: "Lease",
    category: "Cluster",
    icon: "🤝",
    description: "Distributed lease for leader election",
    detailedDescription:
      "Leases provide a mechanism for distributing leader election locks. They are used by system components like kube-controller-manager and kube-scheduler for leader election, and can be used by custom controllers.",
    useCases: [
      "Leader election",
      "Node heartbeats",
      "Controller coordination",
      "Distributed locking",
    ],
    yamlExample: `apiVersion: coordination.k8s.io/v1
kind: Lease
metadata:
  name: my-controller-lock
  namespace: kube-system
spec:
  holderIdentity: controller-instance-1
  leaseDurationSeconds: 15
  renewTime: "2024-01-01T00:00:00Z"`,
    docsUrl: "https://kubernetes.io/docs/concepts/architecture/leases/",
  },
  {
    id: "event",
    name: "Event",
    shortName: "ev",
    category: "Cluster",
    icon: "📢",
    description: "Records cluster state changes",
    detailedDescription:
      "Events are reports of an event somewhere in the cluster. They record state changes and errors, providing insight into what is happening inside your cluster. Events have a limited lifetime and are garbage collected.",
    useCases: [
      "Debugging and troubleshooting",
      "Monitoring cluster activity",
      "Alerting on issues",
      "Audit trail",
    ],
    yamlExample: `# Events are typically created by the system
# View events with:
kubectl get events --sort-by='.lastTimestamp'

# Or describe a resource to see its events:
kubectl describe pod my-pod`,
    docsUrl: "https://kubernetes.io/docs/reference/kubernetes-api/cluster-resources/event-v1/",
  },
  {
    id: "customresourcedefinition",
    name: "CustomResourceDefinition",
    shortName: "crd",
    category: "Cluster",
    icon: "🧩",
    description: "Extends Kubernetes API with custom resources",
    detailedDescription:
      "CustomResourceDefinition (CRD) allows you to extend the Kubernetes API by creating your own resource types. Once created, you can use kubectl to manage custom resources just like built-in resources.",
    useCases: [
      "Operator pattern",
      "Custom controllers",
      "Application-specific resources",
      "Platform extensions",
    ],
    yamlExample: `apiVersion: apiextensions.k8s.io/v1
kind: CustomResourceDefinition
metadata:
  name: databases.example.com
spec:
  group: example.com
  versions:
    - name: v1
      served: true
      storage: true
      schema:
        openAPIV3Schema:
          type: object
          properties:
            spec:
              type: object
              properties:
                engine:
                  type: string
                version:
                  type: string
  scope: Namespaced
  names:
    plural: databases
    singular: database
    kind: Database
    shortNames:
    - db`,
    docsUrl: "https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/",
  },
  {
    id: "mutatingwebhookconfiguration",
    name: "MutatingWebhookConfiguration",
    category: "Cluster",
    icon: "✏️",
    description: "Modifies resources during creation",
    detailedDescription:
      "MutatingWebhookConfiguration configures admission webhooks that can modify resources as they are created, updated, or deleted. They run before validation webhooks and can inject sidecars, default values, or modify resources.",
    useCases: [
      "Sidecar injection (Istio, Vault)",
      "Default value injection",
      "Label/annotation addition",
      "Resource modification",
    ],
    yamlExample: `apiVersion: admissionregistration.k8s.io/v1
kind: MutatingWebhookConfiguration
metadata:
  name: my-mutating-webhook
webhooks:
- name: mutate.example.com
  clientConfig:
    service:
      name: webhook-service
      namespace: default
      path: /mutate
  rules:
  - operations: ["CREATE"]
    apiGroups: [""]
    apiVersions: ["v1"]
    resources: ["pods"]
  admissionReviewVersions: ["v1"]
  sideEffects: None`,
    docsUrl: "https://kubernetes.io/docs/reference/access-authn-authz/extensible-admission-controllers/",
  },
  {
    id: "validatingwebhookconfiguration",
    name: "ValidatingWebhookConfiguration",
    category: "Cluster",
    icon: "✅",
    description: "Validates resources during creation",
    detailedDescription:
      "ValidatingWebhookConfiguration configures admission webhooks that can validate resources but cannot modify them. They run after mutating webhooks and can reject requests that don't meet certain criteria.",
    useCases: [
      "Policy enforcement",
      "Security validation",
      "Configuration validation",
      "Compliance checks",
    ],
    yamlExample: `apiVersion: admissionregistration.k8s.io/v1
kind: ValidatingWebhookConfiguration
metadata:
  name: my-validating-webhook
webhooks:
- name: validate.example.com
  clientConfig:
    service:
      name: webhook-service
      namespace: default
      path: /validate
  rules:
  - operations: ["CREATE", "UPDATE"]
    apiGroups: ["apps"]
    apiVersions: ["v1"]
    resources: ["deployments"]
  admissionReviewVersions: ["v1"]
  sideEffects: None`,
    docsUrl: "https://kubernetes.io/docs/reference/access-authn-authz/extensible-admission-controllers/",
  },
  {
    id: "gateway",
    name: "Gateway",
    shortName: "gtw",
    category: "Networking",
    icon: "🚪",
    description: "Gateway API entry point for traffic",
    detailedDescription:
      "Gateway represents an instance of a service-traffic handling infrastructure. It is the entry point for external traffic and provides a way to configure load balancers, proxies, and other traffic-handling components using the Gateway API.",
    useCases: [
      "Multi-cluster networking",
      "Advanced traffic routing",
      "Service mesh gateways",
      "API gateway patterns",
    ],
    yamlExample: `apiVersion: gateway.networking.k8s.io/v1
kind: Gateway
metadata:
  name: my-gateway
spec:
  gatewayClassName: istio
  listeners:
  - name: http
    protocol: HTTP
    port: 80
    allowedRoutes:
      namespaces:
        from: All`,
    docsUrl: "https://gateway-api.sigs.k8s.io/api-types/gateway/",
  },
  {
    id: "httproute",
    name: "HTTPRoute",
    category: "Networking",
    icon: "🛣️",
    description: "HTTP routing rules for Gateway API",
    detailedDescription:
      "HTTPRoute provides a way to route HTTP requests to backend services. It is part of the Gateway API and offers more expressive routing capabilities than Ingress, including header-based routing, traffic splitting, and more.",
    useCases: [
      "Path-based routing",
      "Header-based routing",
      "Traffic splitting (canary)",
      "Request/response modification",
    ],
    yamlExample: `apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata:
  name: my-http-route
spec:
  parentRefs:
  - name: my-gateway
  hostnames:
  - "example.com"
  rules:
  - matches:
    - path:
        type: PathPrefix
        value: /api
    backendRefs:
    - name: api-service
      port: 80`,
    docsUrl: "https://gateway-api.sigs.k8s.io/api-types/httproute/",
  },
  {
    id: "gatewayclass",
    name: "GatewayClass",
    category: "Networking",
    icon: "🏛️",
    description: "Defines Gateway controller classes",
    detailedDescription:
      "GatewayClass defines a class of Gateways and the controller that implements them. It is cluster-scoped and allows administrators to define different types of gateway implementations available in the cluster.",
    useCases: [
      "Controller selection",
      "Gateway implementation types",
      "Multi-controller environments",
      "Vendor-specific configurations",
    ],
    yamlExample: `apiVersion: gateway.networking.k8s.io/v1
kind: GatewayClass
metadata:
  name: my-gateway-class
spec:
  controllerName: example.com/gateway-controller
  description: "Gateway class for production traffic"`,
    docsUrl: "https://gateway-api.sigs.k8s.io/api-types/gatewayclass/",
  },
  {
    id: "certificate",
    name: "Certificate",
    shortName: "cert",
    category: "Security",
    icon: "📜",
    description: "TLS certificate management (cert-manager)",
    detailedDescription:
      "Certificate is a cert-manager resource that represents a TLS certificate. It automates the process of obtaining, renewing, and using TLS certificates from various issuers like Let's Encrypt, Vault, or self-signed CAs.",
    useCases: [
      "Automated TLS certificates",
      "Let's Encrypt integration",
      "Certificate rotation",
      "mTLS implementation",
    ],
    yamlExample: `apiVersion: cert-manager.io/v1
kind: Certificate
metadata:
  name: my-certificate
spec:
  secretName: my-tls-secret
  duration: 2160h
  renewBefore: 360h
  subject:
    organizations:
      - my-organization
  dnsNames:
    - example.com
    - www.example.com
  issuerRef:
    name: letsencrypt-prod
    kind: ClusterIssuer`,
    docsUrl: "https://cert-manager.io/docs/usage/certificate/",
  },
  {
    id: "issuer",
    name: "Issuer",
    category: "Security",
    icon: "🏢",
    description: "Certificate authority for cert-manager",
    detailedDescription:
      "Issuer is a cert-manager resource that represents a certificate authority. It defines how cert-manager will request TLS certificates. Issuers are namespaced, while ClusterIssuers are cluster-wide.",
    useCases: [
      "ACME/Let's Encrypt",
      "Self-signed certificates",
      "Vault integration",
      "Internal CA",
    ],
    yamlExample: `apiVersion: cert-manager.io/v1
kind: Issuer
metadata:
  name: letsencrypt-prod
spec:
  acme:
    server: https://acme-v02.api.letsencrypt.org/directory
    email: admin@example.com
    privateKeySecretRef:
      name: letsencrypt-prod-key
    solvers:
    - http01:
        ingress:
          class: nginx`,
    docsUrl: "https://cert-manager.io/docs/concepts/issuer/",
  },
  {
    id: "servicemonitor",
    name: "ServiceMonitor",
    shortName: "sm",
    category: "Cluster",
    icon: "📈",
    description: "Prometheus service discovery (Prometheus Operator)",
    detailedDescription:
      "ServiceMonitor is a Prometheus Operator CRD that declaratively specifies how services should be monitored. It automatically configures Prometheus to scrape metrics from labeled services.",
    useCases: [
      "Application metrics collection",
      "Service discovery for Prometheus",
      "Custom metrics scraping",
      "Multi-namespace monitoring",
    ],
    yamlExample: `apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: my-service-monitor
  labels:
    release: prometheus
spec:
  selector:
    matchLabels:
      app: my-app
  endpoints:
  - port: metrics
    interval: 30s
    path: /metrics`,
    docsUrl: "https://prometheus-operator.dev/docs/operator/design/#servicemonitor",
  },
  {
    id: "podmonitor",
    name: "PodMonitor",
    category: "Cluster",
    icon: "🔍",
    description: "Prometheus pod discovery (Prometheus Operator)",
    detailedDescription:
      "PodMonitor is similar to ServiceMonitor but targets Pods directly rather than through Services. It is useful when you need to monitor Pods that don't have a Service or when you need pod-level granularity.",
    useCases: [
      "DaemonSet monitoring",
      "Job metrics collection",
      "Pod-level metrics",
      "Sidecar monitoring",
    ],
    yamlExample: `apiVersion: monitoring.coreos.com/v1
kind: PodMonitor
metadata:
  name: my-pod-monitor
spec:
  selector:
    matchLabels:
      app: my-app
  podMetricsEndpoints:
  - port: metrics
    interval: 15s`,
    docsUrl: "https://prometheus-operator.dev/docs/operator/design/#podmonitor",
  },
  {
    id: "prometheusrule",
    name: "PrometheusRule",
    category: "Cluster",
    icon: "📋",
    description: "Alerting and recording rules for Prometheus",
    detailedDescription:
      "PrometheusRule defines Prometheus alerting and recording rules. These rules are automatically loaded by Prometheus Operator, allowing you to define alerts and aggregations declaratively.",
    useCases: [
      "Alert definitions",
      "Recording rules",
      "SLI/SLO metrics",
      "Aggregated metrics",
    ],
    yamlExample: `apiVersion: monitoring.coreos.com/v1
kind: PrometheusRule
metadata:
  name: my-alerts
  labels:
    release: prometheus
spec:
  groups:
  - name: my-rules
    rules:
    - alert: HighErrorRate
      expr: rate(http_errors_total[5m]) > 0.1
      for: 5m
      labels:
        severity: critical
      annotations:
        summary: "High error rate detected"`,
    docsUrl: "https://prometheus-operator.dev/docs/operator/design/#prometheusrule",
  },
  {
    id: "externalsecret",
    name: "ExternalSecret",
    category: "Security",
    icon: "🔑",
    description: "Sync secrets from external providers",
    detailedDescription:
      "ExternalSecret is a resource from External Secrets Operator that syncs secrets from external secret management systems like AWS Secrets Manager, HashiCorp Vault, Azure Key Vault, and GCP Secret Manager into Kubernetes Secrets.",
    useCases: [
      "AWS Secrets Manager integration",
      "HashiCorp Vault secrets",
      "Azure Key Vault secrets",
      "GCP Secret Manager",
    ],
    yamlExample: `apiVersion: external-secrets.io/v1beta1
kind: ExternalSecret
metadata:
  name: my-external-secret
spec:
  refreshInterval: 1h
  secretStoreRef:
    name: aws-secrets-manager
    kind: SecretStore
  target:
    name: my-secret
  data:
  - secretKey: password
    remoteRef:
      key: my-app/database
      property: password`,
    docsUrl: "https://external-secrets.io/latest/introduction/overview/",
  },
  {
    id: "kustomization",
    name: "Kustomization",
    category: "Configuration",
    icon: "🎨",
    description: "GitOps configuration for Flux CD",
    detailedDescription:
      "Kustomization is a Flux CD resource that defines a pipeline for fetching, decrypting, building, validating, and applying Kustomize overlays or plain Kubernetes manifests from a Git repository or OCI artifact.",
    useCases: [
      "GitOps deployments",
      "Environment-specific configs",
      "Continuous delivery",
      "Multi-cluster sync",
    ],
    yamlExample: `apiVersion: kustomize.toolkit.fluxcd.io/v1
kind: Kustomization
metadata:
  name: my-app
  namespace: flux-system
spec:
  interval: 10m
  path: ./deploy/production
  prune: true
  sourceRef:
    kind: GitRepository
    name: my-app-repo
  targetNamespace: production`,
    docsUrl: "https://fluxcd.io/flux/components/kustomize/kustomization/",
  },
  {
    id: "helmrelease",
    name: "HelmRelease",
    shortName: "hr",
    category: "Configuration",
    icon: "⛵",
    description: "Declarative Helm chart management",
    detailedDescription:
      "HelmRelease is a Flux CD resource that automates the installation, upgrade, and uninstallation of Helm charts. It provides a declarative way to manage Helm releases with GitOps workflows.",
    useCases: [
      "GitOps Helm deployments",
      "Automated chart upgrades",
      "Values management",
      "Dependency management",
    ],
    yamlExample: `apiVersion: helm.toolkit.fluxcd.io/v2beta1
kind: HelmRelease
metadata:
  name: nginx
  namespace: default
spec:
  interval: 5m
  chart:
    spec:
      chart: nginx
      version: ">=1.0.0"
      sourceRef:
        kind: HelmRepository
        name: bitnami
        namespace: flux-system
  values:
    replicaCount: 2
    service:
      type: LoadBalancer`,
    docsUrl: "https://fluxcd.io/flux/components/helm/helmreleases/",
  },
  {
    id: "application",
    name: "Application",
    shortName: "app",
    category: "Configuration",
    icon: "📱",
    description: "ArgoCD application definition",
    detailedDescription:
      "Application is an ArgoCD resource that defines the desired state of an application and how to sync it from a source (Git repository or Helm chart) to the target Kubernetes cluster. It enables GitOps-style continuous delivery.",
    useCases: [
      "GitOps deployments",
      "Multi-cluster management",
      "Automated sync",
      "Application lifecycle management",
    ],
    yamlExample: `apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: my-app
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/org/repo
    targetRevision: HEAD
    path: deploy/overlays/production
  destination:
    server: https://kubernetes.default.svc
    namespace: production
  syncPolicy:
    automated:
      prune: true
      selfHeal: true`,
    docsUrl: "https://argo-cd.readthedocs.io/en/stable/operator-manual/declarative-setup/",
  },
  {
    id: "virtualservice",
    name: "VirtualService",
    shortName: "vs",
    category: "Networking",
    icon: "🔀",
    description: "Istio traffic routing rules",
    detailedDescription:
      "VirtualService is an Istio resource that defines traffic routing rules for one or more hostnames. It enables sophisticated traffic management including traffic splitting, fault injection, retries, and timeouts.",
    useCases: [
      "Canary deployments",
      "A/B testing",
      "Traffic mirroring",
      "Fault injection testing",
    ],
    yamlExample: `apiVersion: networking.istio.io/v1beta1
kind: VirtualService
metadata:
  name: my-service
spec:
  hosts:
  - my-service
  http:
  - match:
    - headers:
        end-user:
          exact: jason
    route:
    - destination:
        host: my-service
        subset: v2
  - route:
    - destination:
        host: my-service
        subset: v1
      weight: 90
    - destination:
        host: my-service
        subset: v2
      weight: 10`,
    docsUrl: "https://istio.io/latest/docs/reference/config/networking/virtual-service/",
  },
  {
    id: "destinationrule",
    name: "DestinationRule",
    shortName: "dr",
    category: "Networking",
    icon: "🎯",
    description: "Istio traffic policies for destinations",
    detailedDescription:
      "DestinationRule defines policies that apply to traffic intended for a service after routing has occurred. It configures load balancing, connection pool size, outlier detection, and TLS settings for upstream services.",
    useCases: [
      "Load balancing configuration",
      "Circuit breaker settings",
      "mTLS configuration",
      "Service subsets/versions",
    ],
    yamlExample: `apiVersion: networking.istio.io/v1beta1
kind: DestinationRule
metadata:
  name: my-service
spec:
  host: my-service
  trafficPolicy:
    connectionPool:
      tcp:
        maxConnections: 100
    outlierDetection:
      consecutive5xxErrors: 5
      interval: 30s
  subsets:
  - name: v1
    labels:
      version: v1
  - name: v2
    labels:
      version: v2`,
    docsUrl: "https://istio.io/latest/docs/reference/config/networking/destination-rule/",
  },
  {
    id: "authorizationpolicy",
    name: "AuthorizationPolicy",
    category: "Security",
    icon: "🚫",
    description: "Istio access control policies",
    detailedDescription:
      "AuthorizationPolicy enables access control on workloads in the mesh. It supports ALLOW, DENY, and CUSTOM actions, and can be based on source identities, request headers, JWT claims, and more.",
    useCases: [
      "Service-to-service authorization",
      "JWT-based access control",
      "Namespace isolation",
      "Zero-trust security",
    ],
    yamlExample: `apiVersion: security.istio.io/v1beta1
kind: AuthorizationPolicy
metadata:
  name: httpbin-policy
  namespace: default
spec:
  selector:
    matchLabels:
      app: httpbin
  action: ALLOW
  rules:
  - from:
    - source:
        principals: ["cluster.local/ns/default/sa/frontend"]
    to:
    - operation:
        methods: ["GET"]
        paths: ["/api/*"]`,
    docsUrl: "https://istio.io/latest/docs/reference/config/security/authorization-policy/",
  },
]
