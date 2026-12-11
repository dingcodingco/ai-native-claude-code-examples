import os
import httpx
from mcp.server import MCPServer

mcp = MCPServer("team-tools")


@mcp.tool()
def get_deploy_status(service: str) -> str:
    """사내 배포 시스템에서 서비스의 현재 배포 상태를 조회한다."""
    token = os.environ["DEPLOY_API_TOKEN"]
    resp = httpx.get(
        f"https://deploy.internal.example.com/api/status/{service}",
        headers={"Authorization": f"Bearer {token}"},
        timeout=10,
    )
    resp.raise_for_status()
    return resp.text


if __name__ == "__main__":
    mcp.run()
