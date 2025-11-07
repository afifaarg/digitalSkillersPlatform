import React, { useEffect } from "react";
import { Card, Table, Tag, Badge, Typography, Spin, Empty } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { savePaiementHistoryAsync } from "../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { selectPaiementHistory } from "../../../store/features/gestionUtilisateurs/gestionUsersSlice";
import dayjs from "dayjs";

const { Text } = Typography;

const HistoryPaiement = () => {
  const dispatch = useDispatch();
  const { data: planHistory, loading } = useSelector(selectPaiementHistory);

  useEffect(() => {
    dispatch(savePaiementHistoryAsync());
  }, [dispatch]);

  const columns = [
    {
      title: "Plan",
      dataIndex: "plan_name",
      key: "plan_name",
      render: (text) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: "Start Date",
      dataIndex: "start_date",
      key: "start_date",
      render: (date) => <Text>{dayjs(date).format("YYYY-MM-DD HH:mm")}</Text>,
    },
    {
      title: "End Date",
      dataIndex: "end_date",
      key: "end_date",
      render: (date) => <Text>{dayjs(date).format("YYYY-MM-DD HH:mm")}</Text>,
    },
    {
      title: "Duration",
      key: "duration",
      render: (_, record) => {
        const start = dayjs(record.start_date);
        const end = dayjs(record.end_date);
        const duration = end.diff(start, "day");
        return <Text>{duration} days</Text>;
      },
    },
    {
      title: "Status",
      dataIndex: "is_active",
      key: "is_active",
      render: (active) => (
        <Badge
          status={active ? "success" : "default"}
          text={active ? "Active" : "Expired"}
        />
      ),
    },
  ];

  return (
    <Card
      className="border-0 shadow-sm"
      style={{ borderRadius: 12, padding: 16 }}
      title={
        <Text strong style={{ fontSize: 16 }}>
          Subscription History
        </Text>
      }
    >
      <Spin spinning={loading}>
        {planHistory?.length > 0 ? (
          <Table
            dataSource={planHistory}
            columns={columns}
            rowKey="id"
            pagination={false}
            size="middle"
            bordered
          />
        ) : (
          <Empty description="No subscription history found" />
        )}
      </Spin>
    </Card>
  );
};

export default HistoryPaiement;
