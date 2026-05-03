import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Table, Input, Space, Button, Modal, Form, InputNumber, Upload, Image, message } from 'antd'
import { SearchOutlined, PlusOutlined, UploadOutlined } from '@ant-design/icons'
import { searchProducts, batchAddProducts } from '@/api/product'
import { Product } from '@/types/product'

const ProductList = () => {
  const navigate = useNavigate()
  const [data, setData] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [keyword, setKeyword] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [form] = Form.useForm()
  const [mainImageFile, setMainImageFile] = useState<File | null>(null)
  const [imageFiles, setImageFiles] = useState<File[]>([])

  const fetchData = async (name?: string) => {
    setLoading(true)
    try {
      const res = await searchProducts(name)
      if (res.data.code === 200) {
        setData(res.data.data)
      }
    } catch (err) {
      console.error('查询商品失败', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleSearch = () => {
    fetchData(keyword || undefined)
  }

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      setSubmitting(true)

      const formData = new FormData()
      formData.append('items', JSON.stringify([{
        name: values.name,
        num: values.num,
        detail: values.detail || '',
      }]))

      if (mainImageFile) {
        formData.append('mainImage', mainImageFile)
      }
      imageFiles.forEach((file) => {
        formData.append('images', file)
      })

      const res = await batchAddProducts(formData)
      if (res.data.code === 200) {
        message.success('新增成功')
        setModalOpen(false)
        form.resetFields()
        setMainImageFile(null)
        setImageFiles([])
        fetchData()
      } else {
        message.error(res.data.msg || '新增失败')
      }
    } catch {
      // form validation error
    } finally {
      setSubmitting(false)
    }
  }

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: '商品主图',
      dataIndex: 'mainImage',
      key: 'mainImage',
      width: 100,
      render: (url: string) =>
        url ? (
          <Image src={url} width={60} height={60} style={{ objectFit: 'cover', borderRadius: 4 }} />
        ) : (
          <span style={{ color: '#ccc' }}>暂无</span>
        ),
    },
    {
      title: '商品名称',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: Product) => (
        <a onClick={() => navigate(`/product/${record.id}`)}>{text}</a>
      ),
    },
    {
      title: '数量',
      dataIndex: 'num',
      key: 'num',
      width: 120,
    },
    {
      title: '详情',
      dataIndex: 'detail',
      key: 'detail',
      ellipsis: true,
    },
  ]

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <Input
          placeholder="搜索商品名称"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onPressEnter={handleSearch}
          style={{ width: 240 }}
          prefix={<SearchOutlined />}
        />
        <Button type="primary" onClick={handleSearch}>搜索</Button>
        <Button onClick={() => { setKeyword(''); fetchData() }}>重置</Button>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>
          批量新增商品
        </Button>
      </Space>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title="批量新增商品"
        open={modalOpen}
        onOk={handleSubmit}
        onCancel={() => { setModalOpen(false); form.resetFields(); setMainImageFile(null); setImageFiles([]) }}
        confirmLoading={submitting}
        width={560}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item label="商品名称" name="name" rules={[{ required: true, message: '请输入商品名称' }]}>
            <Input placeholder="请输入商品名称" />
          </Form.Item>
          <Form.Item label="数量" name="num" rules={[{ required: true, message: '请输入数量' }]}>
            <InputNumber min={0} style={{ width: '100%' }} placeholder="请输入数量" />
          </Form.Item>
          <Form.Item label="详情描述" name="detail">
            <Input.TextArea rows={3} placeholder="请输入详情描述" />
          </Form.Item>
          <Form.Item label="商品主图">
            <Upload
              maxCount={1}
              beforeUpload={(file) => { setMainImageFile(file); return false }}
              onRemove={() => setMainImageFile(null)}
              accept="image/*"
            >
              <Button icon={<UploadOutlined />}>选择主图</Button>
            </Upload>
          </Form.Item>
          <Form.Item label="商品图片（最多9张）">
            <Upload
              maxCount={9}
              multiple
              beforeUpload={(file) => { setImageFiles((prev) => [...prev, file]); return false }}
              onRemove={(file) => setImageFiles((prev) => prev.filter((f) => f !== file))}
              accept="image/*"
            >
              <Button icon={<UploadOutlined />}>选择图片</Button>
            </Upload>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default ProductList
