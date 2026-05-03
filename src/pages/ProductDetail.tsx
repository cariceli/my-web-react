import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Descriptions, Image, Spin, Button, Empty } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import { getProductDetail } from '@/api/product'
import { ProductDetail } from '@/types/product'

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [detail, setDetail] = useState<ProductDetail | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    const fetchDetail = async () => {
      setLoading(true)
      try {
        const res = await getProductDetail(Number(id))
        if (res.data.code === 200) {
          setDetail(res.data.data)
        }
      } catch (err) {
        console.error('获取商品详情失败', err)
      } finally {
        setLoading(false)
      }
    }
    fetchDetail()
  }, [id])

  if (loading) {
    return <Spin style={{ display: 'block', margin: '80px auto' }} />
  }

  if (!detail) {
    return <Empty description="商品不存在" />
  }

  return (
    <div>
      <Button icon={<ArrowLeftOutlined />} style={{ marginBottom: 16 }} onClick={() => navigate('/product')}>
        返回列表
      </Button>

      <Descriptions title={detail.name} bordered column={1}>
        <Descriptions.Item label="ID">{detail.id}</Descriptions.Item>
        <Descriptions.Item label="商品名称">{detail.name}</Descriptions.Item>
        <Descriptions.Item label="数量">{detail.num}</Descriptions.Item>
        <Descriptions.Item label="详情描述">{detail.detail || '暂无'}</Descriptions.Item>
        <Descriptions.Item label="商品主图">
          {detail.mainImage ? (
            <Image src={detail.mainImage} width={200} style={{ borderRadius: 4 }} />
          ) : (
            <span style={{ color: '#ccc' }}>暂无主图</span>
          )}
        </Descriptions.Item>
      </Descriptions>

      <div style={{ marginTop: 24 }}>
        <h3>商品图片</h3>
        {detail.images.length > 0 ? (
          <Image.PreviewGroup>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {detail.images.map((img) => (
                <Image
                  key={img.id}
                  src={img.url}
                  width={160}
                  height={160}
                  style={{ objectFit: 'cover', borderRadius: 4 }}
                />
              ))}
            </div>
          </Image.PreviewGroup>
        ) : (
          <Empty description="暂无商品图片" image={Empty.PRESENTED_IMAGE_SIMPLE} />
        )}
      </div>
    </div>
  )
}

export default ProductDetailPage
