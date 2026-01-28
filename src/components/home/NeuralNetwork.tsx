import { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  z: number; // depth for layering effect
  connections: number[];
}

interface DataPacket {
  fromNode: number;
  toNode: number;
  progress: number;
  speed: number;
}

export function NeuralNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const setCanvasSize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initializeNodes();
    };

    let nodes: Node[] = [];
    const dataPackets: DataPacket[] = [];

    // Create network topology - random distributed nodes
    const initializeNodes = () => {
      nodes = [];
      const nodeCount = 120; // More nodes for denser network
      const maxConnectionDistance = Math.min(canvas.width, canvas.height) * 0.2;

      // Create randomly distributed nodes
      for (let i = 0; i < nodeCount; i++) {
        nodes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z: Math.random(), // depth (0-1)
          connections: []
        });
      }

      // Create connections between nearby nodes
      nodes.forEach((node, i) => {
        nodes.forEach((otherNode, j) => {
          if (i >= j) return;
          
          const dx = node.x - otherNode.x;
          const dy = node.y - otherNode.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          // Connect nodes within range
          if (distance < maxConnectionDistance) {
            node.connections.push(j);
            otherNode.connections.push(i);
          }
        });

        // Limit connections per node
        if (node.connections.length > 6) {
          node.connections = node.connections.slice(0, 6);
        }
      });
    };

    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    // Create initial data packets
    const createDataPacket = () => {
      if (nodes.length === 0) return;
      
      const fromNode = Math.floor(Math.random() * nodes.length);
      const connections = nodes[fromNode].connections;
      
      if (connections.length > 0) {
        const toNode = connections[Math.floor(Math.random() * connections.length)];
        dataPackets.push({
          fromNode,
          toNode,
          progress: 0,
          speed: 0.008 + Math.random() * 0.015
        });
      }
    };

    // Create packets periodically
    const packetInterval = setInterval(() => {
      if (dataPackets.length < 25) {
        createDataPacket();
      }
    }, 200);

    // Initialize some packets
    for (let i = 0; i < 15; i++) {
      setTimeout(() => createDataPacket(), i * 100);
    }

    // Animation loop
    let animationFrameId: number;
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections (static lines)
      nodes.forEach((node, i) => {
        node.connections.forEach(connectionIndex => {
          if (i < connectionIndex) { // Draw each connection only once
            const targetNode = nodes[connectionIndex];
            
            // Use depth for opacity
            const avgDepth = (node.z + targetNode.z) / 2;
            const opacity = 0.08 + avgDepth * 0.12;
            
            ctx.strokeStyle = `rgba(0, 174, 255, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(targetNode.x, targetNode.y);
            ctx.stroke();
          }
        });
      });

      // Update and draw data packets
      for (let index = dataPackets.length - 1; index >= 0; index--) {
        const packet = dataPackets[index];
        packet.progress += packet.speed;

        if (packet.progress >= 1) {
          // Packet reached destination
          const fromNode = packet.toNode;
          const connections = nodes[fromNode].connections;
          
          if (connections.length > 0 && Math.random() > 0.2) {
            // Continue to next node
            const toNode = connections[Math.floor(Math.random() * connections.length)];
            packet.fromNode = fromNode;
            packet.toNode = toNode;
            packet.progress = 0;
            packet.speed = 0.008 + Math.random() * 0.015;
          } else {
            // Remove packet
            dataPackets.splice(index, 1);
          }
          continue;
        }

        const fromNode = nodes[packet.fromNode];
        const toNode = nodes[packet.toNode];
        
        // Calculate packet position
        const x = fromNode.x + (toNode.x - fromNode.x) * packet.progress;
        const y = fromNode.y + (toNode.y - fromNode.y) * packet.progress;
        const depth = fromNode.z + (toNode.z - fromNode.z) * packet.progress;

        // Draw trail
        const trailLength = 0.2;
        const trailStart = Math.max(0, packet.progress - trailLength);
        const x1 = fromNode.x + (toNode.x - fromNode.x) * trailStart;
        const y1 = fromNode.y + (toNode.y - fromNode.y) * trailStart;

        const gradient = ctx.createLinearGradient(x1, y1, x, y);
        gradient.addColorStop(0, 'rgba(0, 174, 255, 0)');
        gradient.addColorStop(1, `rgba(0, 174, 255, ${0.6 + depth * 0.4})`);
        
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x, y);
        ctx.stroke();

        // Draw packet glow
        const glowSize = 5 + depth * 3;
        const packetGradient = ctx.createRadialGradient(x, y, 0, x, y, glowSize);
        packetGradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        packetGradient.addColorStop(0.3, 'rgba(0, 174, 255, 0.9)');
        packetGradient.addColorStop(1, 'rgba(0, 174, 255, 0)');
        
        ctx.fillStyle = packetGradient;
        ctx.beginPath();
        ctx.arc(x, y, glowSize, 0, Math.PI * 2);
        ctx.fill();

        // Core bright dot
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw nodes
      nodes.forEach(node => {
        const size = 2 + node.z * 2;
        const glowSize = 4 + node.z * 4;
        const opacity = 0.4 + node.z * 0.6;

        // Outer glow
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, glowSize);
        gradient.addColorStop(0, `rgba(0, 174, 255, ${opacity * 0.8})`);
        gradient.addColorStop(0.5, `rgba(0, 174, 255, ${opacity * 0.4})`);
        gradient.addColorStop(1, 'rgba(0, 174, 255, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, glowSize, 0, Math.PI * 2);
        ctx.fill();

        // Node core
        ctx.fillStyle = `rgba(0, 174, 255, ${opacity})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, size, 0, Math.PI * 2);
        ctx.fill();

        // Bright center for prominent nodes
        if (node.z > 0.7) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
          ctx.beginPath();
          ctx.arc(node.x, node.y, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      cancelAnimationFrame(animationFrameId);
      clearInterval(packetInterval);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
    />
  );
}
